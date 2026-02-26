import prisma from '../lib/prisma.js';
import type { CreateTaskInput, UpdateTaskInput, TasksFilter } from '../schemas/tasks.schema.js';
import { handlePrismaError } from '../errors/prisma.handler.js';

export class TasksService {
  async getByFilter(filter: TasksFilter) {
    const { title, description, status, sortBy, sortOrder } = filter;
    
    const where: any = {};
    if (title) where.title = { contains: title, mode: 'insensitive' };
    if (description) where.description = { contains: description, mode: 'insensitive' };
    if (status) where.status = status;

    return prisma.task.findMany({
      where,
      orderBy: {
        [sortBy]: sortOrder,
      },
    });
  }

  async getById(id: string) {
    return prisma.task.findUnique({
      where: { id },
    });
  }

  async create(data: CreateTaskInput) {
    try {
      return await prisma.task.create({
        data: {
          title: data.title,
          description: data.description ?? null,
          status: data.status,
        },
      });
    } catch (error) {
      return handlePrismaError(error, 'Task');
    }
  }

  async update(id: string, data: UpdateTaskInput) {
    try {
      return await prisma.task.update({
        where: { id },
        data: {
          ...(data.title !== undefined && { title: data.title }),
          ...(data.description !== undefined && { description: data.description ?? null }),
          ...(data.status !== undefined && { status: data.status }),
        },
      });
    } catch (error) {
      return handlePrismaError(error, 'Task');
    }
  }

  async delete(id: string) {
    try {
      return await prisma.task.delete({
        where: { id },
      });
    } catch (error) {
      return handlePrismaError(error, 'Task');
    }
  }
}

export const tasksService = new TasksService();
