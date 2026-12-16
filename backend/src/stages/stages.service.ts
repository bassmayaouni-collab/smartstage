
import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { Prisma, PrismaClient } from '@prisma/client';

@Injectable()
export class StagesService implements OnModuleDestroy {
  private prisma = new PrismaClient();

  // Afficher tous les stages
  findAll() {
    return this.prisma.stage.findMany();
  }

  // Afficher un stage par son ID
  findOne(id: number) {
    return this.prisma.stage.findUnique({
      where: { id }
    });
  }

  // Ajouter un stage
  create(data: Prisma.StageCreateInput) {
    return this.prisma.stage.create({
      data
    });
  }

  // Modifier un stage
  update(id: number, data: Prisma.StageUpdateInput) {
    return this.prisma.stage.update({
      where: { id },
      data
    });
  }

  // Supprimer un stage
  remove(id: number) {
    return this.prisma.stage.delete({
      where: { id }
    });
  }

  async onModuleDestroy() {
    await this.prisma.$disconnect();
  }
}
