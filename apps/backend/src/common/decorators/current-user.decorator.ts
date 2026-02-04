import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export interface ICurrentUser {
  id: string;
  email: string;
  country: string;
  roles: string[];
}

export const CurrentUser = createParamDecorator((data: keyof ICurrentUser | undefined, ctx: ExecutionContext) => {
  const request = ctx.switchToHttp().getRequest<Request & { user: ICurrentUser }>();
  const user = request.user;

  if (!user) {
    return null;
  }

  return data ? user[data] : user;
});
