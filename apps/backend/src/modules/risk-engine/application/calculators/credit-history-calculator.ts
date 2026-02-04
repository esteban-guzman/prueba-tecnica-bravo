import { Injectable } from '@nestjs/common';
import { CreditTypeOrmEntity } from '@modules/credits/infrastructure/persistence/typeorm/entities/credit.typeorm-entity';
import { RiskConfig } from '../config/risk-config.interface';
import { scoreFromMultiplier } from './score-from-multiplier.util';

export interface CreditHistoryInput {
  creditScore?: number;
  hasDefaultHistory?: boolean;
  activeCredits?: number;
  onTimePayments?: number;
  creditAge?: number;
}

@Injectable()
export class CreditHistoryCalculator {
  /**
   * Calcula el riesgo asociado al historial crediticio del cliente.
   *
   * - 100 pts: ≤ 50 % del límite permitido (muy bajo riesgo)
   * - 80 pts: 50-75 % del límite (riesgo bajo)
   * - 60 pts: 75-100 % del límite (riesgo medio)
   * - <60 pts: >100 % del límite (riesgo alto, penalización lineal)
   *
   * El límite se define en `config.thresholds.maxCreditHistoryMultiplier`
   * y equivale al ratio (puntuación crediticia / ingresos) máximo aceptable.
   */
  calculateFromParams(creditScore: number, monthlyIncome: number, config: RiskConfig): number {
    const multiplier = creditScore / monthlyIncome;
    const maxMultiplier = config.thresholds.maxAmountMultiplier;
    return scoreFromMultiplier(multiplier, maxMultiplier);
  }

  /**
   * Versión conveniente: extrae los valores de la entidad Credit.
   *
   * ⚠️ SIMULATION: Uses a hardcoded credit score of 700.
   * In production, this should fetch the actual credit score from a credit bureau.
   */
  calculateFromApplication(application: CreditTypeOrmEntity, config: RiskConfig): number {
    // TODO: Replace with real credit bureau integration
    const creditScore = 700; // Simulated credit score until real bureau integration
    const income = parseFloat(application.monthlyIncome);
    return this.calculateFromParams(creditScore, income, config);
  }

  // legacy calculation removed — use calculateFromParams instead

  /**
   * Simulates a credit bureau lookup for testing purposes.
   *
   * ⚠️ SIMULATION: This method generates deterministic mock data based on document number hash.
   * It does NOT connect to a real credit bureau.
   *
   * In production, this should be replaced with:
   * - Real credit bureau API integration (e.g., Equifax, TransUnion, Experian)
   * - Proper error handling for API failures
   * - Caching of bureau responses
   * - Compliance with data protection regulations
   *
   * @param documentNumber The document number to look up
   * @returns Simulated credit history data
   */
  async simulateCreditBureauLookup(documentNumber: string): Promise<CreditHistoryInput> {
    await new Promise((resolve) => setTimeout(resolve, 100));

    const hash = this.hashCode(documentNumber);

    return {
      creditScore: 500 + (hash % 300),
      hasDefaultHistory: hash % 10 < 2,
      activeCredits: hash % 6,
      onTimePayments: 70 + (hash % 30),
      creditAge: hash % 120,
    };
  }

  private hashCode(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash;
    }
    return Math.abs(hash);
  }
}
