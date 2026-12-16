

import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  ParseIntPipe,
  NotFoundException
} from '@nestjs/common';

import { Prisma } from '@prisma/client';
import { StagesService } from './stages.service';

@Controller('stages')
export class StagesController {
  constructor(private readonly service: StagesService) {}

  // GET : afficher tous les stages
  @Get()
  findAll() {
    return this.service.findAll();
  }

  // GET : afficher un stage par ID
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const stage = await this.service.findOne(id);

    if (!stage) {
      throw new NotFoundException('Stage introuvable');
    }

    return stage;
  }

  // POST : ajouter un stage
  @Post()
  create(@Body() data: Prisma.StageCreateInput) {
    return this.service.create(data);
  }

  // PATCH : modifier un stage
  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Prisma.StageUpdateInput
  ) {
    const stage = await this.service.findOne(id);

    if (!stage) {
      throw new NotFoundException('Stage introuvable');
    }

    return this.service.update(id, data);
  }

  // DELETE : supprimer un stage
  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    const stage = await this.service.findOne(id);

    if (!stage) {
      throw new NotFoundException('Stage introuvable');
    }

    return this.service.remove(id);
  }
}
