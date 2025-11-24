import { Controller, Get, Post, Delete, Body, Param, Res, HttpStatus } from '@nestjs/common';
import type { Response } from 'express';

import { AppService } from './app.service';
import { CreateLinkDto } from './links/dto/create-link.dto';

@Controller()
export class AppController {
  private startTime = Date.now();

  constructor(private readonly appService: AppService) {}

  @Get('healthz')
  healthCheck() {
    return {
      ok: true,
      version: '1.0',
      uptime: Math.floor((Date.now() - this.startTime) / 1000),
    };
  }


  @Post('api/links')
  async create(@Body() createLinkDto: CreateLinkDto, @Res() res: Response) {
    try {
      const link = await this.appService.create(createLinkDto);
      return res.status(HttpStatus.CREATED).json(link);
    } catch (error) {
      if (error.status === 409) {
        return res.status(HttpStatus.CONFLICT).json({ message: error.message });
      }
      return res.status(HttpStatus.BAD_REQUEST).json({ message: error.message });
    }
  }

  @Get('api/links')
  async findAll() {
    return this.appService.findAll();
  }

  @Get('api/links/:code')
  async findOne(@Param('code') code: string) {
    return this.appService.findOne(code);
  }

  @Delete('api/links/:code')
  async remove(@Param('code') code: string) {
    return this.appService.remove(code);
  }

  @Get(':code')
  async redirect(@Param('code') code: string, @Res() res: Response) {
    try {
      const url = await this.appService.redirect(code);
      return res.redirect(302, url);
    } catch (error) {
      return res.status(HttpStatus.NOT_FOUND).send('Link not found');
    }
  }
}
