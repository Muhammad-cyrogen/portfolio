import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';

export interface AdminJwtPayload {
  sub: string;
  role: 'admin';
  type: 'access' | 'refresh';
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<Request>();
    const cookieToken = req.cookies?.access_token as string | undefined;
    const authHeader = req.headers.authorization;
    const bearerToken =
      authHeader && authHeader.startsWith('Bearer ')
        ? authHeader.slice(7)
        : undefined;

    const token = cookieToken || bearerToken;
    if (!token) {
      throw new UnauthorizedException('Autentifikatsiya talab qilinadi');
    }

    try {
      const payload = await this.jwtService.verifyAsync<AdminJwtPayload>(
        token,
        {
          secret:
            process.env.JWT_ACCESS_SECRET ||
            'dev_access_secret_change_in_production',
        },
      );

      if (payload.type !== 'access' || payload.role !== 'admin') {
        throw new UnauthorizedException('Noto‘g‘ri token');
      }

      (req as Request & { admin?: AdminJwtPayload }).admin = payload;
      return true;
    } catch {
      throw new UnauthorizedException('Sessiya muddati tugagan yoki yaroqsiz');
    }
  }
}
