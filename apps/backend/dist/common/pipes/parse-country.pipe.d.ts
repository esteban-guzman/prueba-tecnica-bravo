import { PipeTransform, ArgumentMetadata } from '@nestjs/common';
export declare class ParseCountryPipe implements PipeTransform<string> {
    transform(value: string, metadata: ArgumentMetadata): string;
}
