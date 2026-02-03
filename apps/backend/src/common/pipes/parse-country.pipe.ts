import {
  PipeTransform,
  Injectable,
  ArgumentMetadata,
  BadRequestException,
} from '@nestjs/common';

const SUPPORTED_COUNTRIES = ['ES', 'MX', 'PT'];

@Injectable()
export class ParseCountryPipe implements PipeTransform<string> {
  transform(value: string, metadata: ArgumentMetadata): string {
    if (!value) {
      throw new BadRequestException('Country code is required');
    }

    const country = value.toUpperCase();

    if (!SUPPORTED_COUNTRIES.includes(country)) {
      throw new BadRequestException(
        `Invalid country code. Supported: ${SUPPORTED_COUNTRIES.join(', ')}`,
      );
    }

    return country;
  }
}
