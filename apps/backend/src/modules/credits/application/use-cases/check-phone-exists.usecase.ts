import { Injectable, Inject } from '@nestjs/common';
import { ICreditRepository, CREDIT_REPOSITORY } from '@modules/credits/domain/repositories/credit.repository.interface';

@Injectable()
export class CheckPhoneExistsUseCase {
  constructor(
    @Inject(CREDIT_REPOSITORY)
    private readonly repository: ICreditRepository,
  ) {}

  async execute(phone: string): Promise<{ exists: boolean }> {
    const credit = await this.repository.findByPhone(phone);
    return { exists: !!credit };
  }
}
