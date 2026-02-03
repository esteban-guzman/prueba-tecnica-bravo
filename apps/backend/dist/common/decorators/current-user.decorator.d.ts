export interface CurrentUserData {
    id: string;
    email: string;
    country: string;
    roles: string[];
}
export declare const CurrentUser: (...dataOrPipes: (import("@nestjs/common").PipeTransform<any, any> | import("@nestjs/common").Type<import("@nestjs/common").PipeTransform<any, any>> | keyof CurrentUserData | undefined)[]) => ParameterDecorator;
