import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import type { Request } from 'express';

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

/**
 * Basic Origin / Referer CSRF check for cookie-authenticated mutating requests.
 */
@Injectable()
export class OriginGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<Request>();
    if (SAFE_METHODS.has(req.method.toUpperCase())) {
      return true;
    }

    const allowedOrigin = (
      process.env.FRONTEND_URL || 'http://localhost:3000'
    ).replace(/\/+$/, '');

    const origin = req.headers.origin;
    const referer = req.headers.referer;

    // Allow non-browser / server-to-server calls without Origin/Referer when not using cookies
    if (!origin && !referer) {
      if (!req.cookies?.access_token && !req.cookies?.refresh_token) {
        return true;
      }
      if (process.env.NODE_ENV !== 'production') {
        return true;
      }
      throw new ForbiddenException('Missing Origin header');
    }

    if (origin && origin.replace(/\/+$/, '') === allowedOrigin) {
      return true;
    }

    if (referer && referer.startsWith(allowedOrigin)) {
      return true;
    }

    throw new ForbiddenException('Invalid request origin');
  }
}
