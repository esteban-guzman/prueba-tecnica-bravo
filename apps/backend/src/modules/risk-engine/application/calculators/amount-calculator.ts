import { Injectable } from '@nestjs/common';
import { RiskConfig } from '../config/risk-config.interface';
import { CreditTypeOrmEntity } from '@modules/credits/infrastructure/persistence/typeorm/entities/credit.typeorm-entity';
import { scoreFromMultiplier } from './score-from-multiplier.util';

/**
 * Calcula el riesgo asociado al importe solicitado respecto
 * a los ingresos mensuales del cliente.
 *
 * - 100 pts: ≤ 50 % del límite permitido (muy bajo riesgo)
 * - 80 pts: 50-75 % del límite (riesgo bajo)
 * - 60 pts: 75-100 % del límite (riesgo medio)
 * - <60 pts: >100 % del límite (riesgo alto, penalización lineal)
 *
 * El límite se define en `config.thresholds.maxAmountMultiplier`
 * y equivale al ratio (importe solicitado / ingresos) máximo aceptable.
 */
@Injectable()
export class AmountCalculator {
  /**
   * Versión genérica: recibe importe e ingresos como números.
   */
  calculateFromParams(requestedAmount: number, monthlyIncome: number, config: RiskConfig): number {
    const multiplier = requestedAmount / monthlyIncome;
    const maxMultiplier = config.thresholds.maxAmountMultiplier;
    return scoreFromMultiplier(multiplier, maxMultiplier);
  }

  /**
   * Versión conveniente: extrae los valores de la entidad Credit.
   */
  calculateFromApplication(application: CreditTypeOrmEntity, config: RiskConfig): number {
    const requested = parseFloat(application.requestedAmount);
    const income = parseFloat(application.monthlyIncome);
    return this.calculateFromParams(requested, income, config);
  }
}
