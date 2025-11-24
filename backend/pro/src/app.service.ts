import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { eq, sql } from 'drizzle-orm';
import { links } from './db/schema/link';
import { CreateLinkDto } from './links/dto/create-link.dto';
import { db } from './db/db-connector/db-connector';

@Injectable()
export class AppService {

  constructor() { }

  private generateCode(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }

  private validateCode(code: string): boolean {
    return /^[A-Za-z0-9]{6,8}$/.test(code);
  }

  private validateUrl(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  async create(dto: CreateLinkDto) {
    if (!this.validateUrl(dto.url)) {
      throw new ConflictException('Invalid URL format');
    }

    let code = dto.code;

    if (code) {
      if (!this.validateCode(code)) {
        throw new ConflictException('Code must be 6-8 alphanumeric characters');
      }

      const existing = await db
        .select()
        .from(links)
        .where(eq(links.code, code));

      if (existing.length > 0) {
        throw new ConflictException('Code already exists');
      }
    } else {
      let attempts = 0;

      while (attempts < 10) {
        code = this.generateCode();

        const existing = await db
          .select()
          .from(links)
          .where(eq(links.code, code));

        if (existing.length === 0) break;
        attempts++;
      }

      if (attempts === 10) {
        throw new ConflictException('Failed to generate unique code');
      }
    }

    const [link] = await db
      .insert(links)
      .values({
        code: code!,
        url: dto.url,
        clicks: 0,
      })
      .returning();

    return link;
  }

  async findAll() {
    return db
      .select()
      .from(links)
      .orderBy(sql`${links.createdAt} DESC`);
  }

  async findOne(code: string) {
    const [link] = await db
      .select()
      .from(links)
      .where(eq(links.code, code));

    if (!link) {
      throw new NotFoundException('Link not found');
    }

    return link;
  }

  async redirect(code: string) {
    const link = await this.findOne(code);

    await db
      .update(links)
      .set({
        clicks: sql`${links.clicks} + 1`,
        lastClicked: new Date(),
      })
      .where(eq(links.code, code));

    return link.url;
  }

  async remove(code: string) {
    const result = await db
      .delete(links)
      .where(eq(links.code, code))
      .returning();

    if (result.length === 0) {
      throw new NotFoundException('Link not found');
    }

    return { deleted: true };
  }
}
