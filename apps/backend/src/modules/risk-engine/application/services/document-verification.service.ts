import { Injectable } from '@nestjs/common';
import { CreditTypeOrmEntity } from '@modules/credits/infrastructure/persistence/typeorm/entities/credit.typeorm-entity';

@Injectable()
export class DocumentVerificationService {
  async calculateDocumentScore(_application: CreditTypeOrmEntity): Promise<number> {
    return 85;
  }
}
