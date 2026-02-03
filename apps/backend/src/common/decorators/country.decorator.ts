import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const Country = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();
    return (
      request.query.country ||
      request.params.country ||
      request.user?.country ||
      null
    );
  },
);
