import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class RevalidateService {
  private readonly logger = new Logger(RevalidateService.name);

  /**
   * Fires a non-blocking On-Demand ISR revalidation webhook to Next.js.
   */
  async revalidateTags(tags: string[] = ['portfolio']): Promise<void> {
    const frontendUrl = (
      process.env.FRONTEND_URL || 'http://localhost:3000'
    ).replace(/\/+$/, '');
    const secret = process.env.REVALIDATE_SECRET;

    if (!secret) {
      this.logger.debug('REVALIDATE_SECRET not set; skipping revalidation.');
      return;
    }

    try {
      const response = await fetch(`${frontendUrl}/api/revalidate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-revalidate-secret': secret,
        },
        body: JSON.stringify({ tags }),
        signal: AbortSignal.timeout(4000),
      });

      if (!response.ok) {
        this.logger.warn(
          `Revalidation webhook returned ${response.status} for tags [${tags.join(', ')}]`,
        );
      }
    } catch (error) {
      this.logger.warn(
        `Revalidation webhook failed (non-blocking): ${error instanceof Error ? error.message : String(error)}`,
      );
    }
  }
}
