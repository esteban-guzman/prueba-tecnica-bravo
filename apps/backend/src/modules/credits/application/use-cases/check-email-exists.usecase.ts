import { Injectable, Inject } from '@nestjs/common';
import { ICreditRepository, CREDIT_REPOSITORY } from '@modules/credits/domain/repositories/credit.repository.interface';

@Injectable()
export class CheckEmailExistsUseCase {
  constructor(
    @Inject(CREDIT_REPOSITORY)
    private readonly repository: ICreditRepository,
  ) {}

  async execute(email: string): Promise<{ exists: boolean }> {
    const credit = await this.repository.findByEmail(email);
    return { exists: !!credit };
  }
}
