import { Injectable } from '@nestjs/common';
import { RiskConfig } from '../config/risk-config.interface';
import { SPAIN_RISK_CONFIG } from '../config/spain.risk-config';
import { MEXICO_RISK_CONFIG } from '../config/mexico.risk-config';

@Injectable()
export class ConfigProvider {
  getConfigForCountry(country: string): RiskConfig {
    const configs: Record<string, RiskConfig> = {
      ES: SPAIN_RISK_CONFIG,
      MX: MEXICO_RISK_CONFIG,
    };

    return configs[country] || SPAIN_RISK_CONFIG;
  }
}
