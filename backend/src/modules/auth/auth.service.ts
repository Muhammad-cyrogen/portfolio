import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import { PrismaService } from '../../prisma/prisma.service.js';
import type { AdminJwtPayload } from './jwt-auth.guard.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  private getAccessSecret() {
    return (
      process.env.JWT_ACCESS_SECRET || 'dev_access_secret_change_in_production'
    );
  }

  private getRefreshSecret() {
    return (
      process.env.JWT_REFRESH_SECRET ||
      'dev_refresh_secret_change_in_production'
    );
  }

  async ensureAdminConfig() {
    let config = await this.prisma.adminConfig.findUnique({
      where: { id: 'singleton' },
    });

    if (!config) {
      const initialPassword = process.env.ADMIN_INITIAL_PASSWORD || 'admin';
      const passwordHash = await bcrypt.hash(initialPassword, 12);
      config = await this.prisma.adminConfig.create({
        data: {
          id: 'singleton',
          passwordHash,
          mustChangePassword: true,
        },
      });
    }

    return config;
  }

  async issueTokens() {
    const accessPayload: AdminJwtPayload = {
      sub: 'admin',
      role: 'admin',
      type: 'access',
    };
    const refreshPayload: AdminJwtPayload = {
      sub: 'admin',
      role: 'admin',
      type: 'refresh',
    };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(accessPayload, {
        secret: this.getAccessSecret(),
        expiresIn: '15m',
      }),
      this.jwtService.signAsync(refreshPayload, {
        secret: this.getRefreshSecret(),
        expiresIn: '7d',
      }),
    ]);

    return { accessToken, refreshToken };
  }

  async login(password: string) {
    const config = await this.ensureAdminConfig();
    const valid = await bcrypt.compare(password, config.passwordHash);
    if (!valid) {
      throw new UnauthorizedException('Parol noto‘g‘ri');
    }

    const tokens = await this.issueTokens();
    return {
      ...tokens,
      mustChangePassword: config.mustChangePassword,
    };
  }

  async refresh(refreshToken: string | undefined) {
    if (!refreshToken) {
      throw new UnauthorizedException('Refresh token topilmadi');
    }

    try {
      const payload = await this.jwtService.verifyAsync<AdminJwtPayload>(
        refreshToken,
        { secret: this.getRefreshSecret() },
      );

      if (payload.type !== 'refresh' || payload.role !== 'admin') {
        throw new UnauthorizedException('Noto‘g‘ri refresh token');
      }

      const config = await this.ensureAdminConfig();
      const tokens = await this.issueTokens();
      return {
        ...tokens,
        mustChangePassword: config.mustChangePassword,
      };
    } catch {
      throw new UnauthorizedException('Sessiya muddati tugagan');
    }
  }

  async getStatus() {
    const config = await this.ensureAdminConfig();
    return {
      authenticated: true,
      mustChangePassword: config.mustChangePassword,
      updatedAt: config.updatedAt,
    };
  }

  async changePassword(currentPassword: string, newPassword: string) {
    const config = await this.ensureAdminConfig();
    const valid = await bcrypt.compare(currentPassword, config.passwordHash);
    if (!valid) {
      throw new UnauthorizedException('Joriy parol noto‘g‘ri');
    }

    if (newPassword.trim().toLowerCase() === 'admin') {
      throw new BadRequestException(
        'Yangi parol sifatida "admin" dan foydalanish mumkin emas',
      );
    }

    if (newPassword === currentPassword) {
      throw new BadRequestException(
        'Yangi parol joriy paroldan farq qilishi kerak',
      );
    }

    const passwordHash = await bcrypt.hash(newPassword, 12);
    await this.prisma.adminConfig.update({
      where: { id: 'singleton' },
      data: {
        passwordHash,
        mustChangePassword: false,
      },
    });

    return {
      success: true,
      mustChangePassword: false,
    };
  }
}
