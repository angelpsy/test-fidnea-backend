import type { Request, Response } from 'express';
import { tasksService } from '../services/tasks.service.js';
import { CreateTaskSchema, UpdateTaskSchema, TasksFilterSchema } from '../schemas/tasks.schema.js';
import { HttpError } from '../errors/http.errors.js';

const TASK_ERROR_MESSAGES: Record<string, string> = {
  'ERR_NOT_FOUND': 'Task not found',
  'ERR_DUPLICATE_ENTRY': 'Task already exists',
  'ERR_DB_OPERATION': 'Database operation error',
};

export class TasksController {
  private getErrorMessage = (errorCode?: string, defaultMessage: string = 'An error occurred'): string => {
    if (errorCode && errorCode in TASK_ERROR_MESSAGES) {
      return TASK_ERROR_MESSAGES[errorCode] ?? defaultMessage;
    }
    return defaultMessage;
  };

  private handleError = (res: Response, error: any, defaultMessage: string) => {
    if (error instanceof HttpError) {
      return res.status(error.statusCode).json({
        error: this.getErrorMessage(error.errorCode, error.message),
        code: error.errorCode,
        details: (error as any).details,
      });
    }
    console.error(error);
    res.status(500).json({ error: defaultMessage });
  };

  getByFilter = async (req: Request, res: Response) => {
    try {
      const filter = TasksFilterSchema.parse(req.query);
      const tasks = await tasksService.getByFilter(filter);
      res.json(tasks);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid filter parameters', details: error.errors });
      }
      this.handleError(res, error, 'Failed to fetch tasks list');
    }
  };

  getById = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      if (!id || typeof id !== 'string') {
        return res.status(400).json({ error: 'Invalid ID' });
      }
      const task = await tasksService.getById(id);
      if (!task) {
        return res.status(404).json({ error: 'Task not found' });
      }
      res.json(task);
    } catch (error) {
      this.handleError(res, error, 'Failed to fetch task');
    }
  };

  create = async (req: Request, res: Response) => {
    try {
      const validatedData = CreateTaskSchema.parse(req.body);
      const task = await tasksService.create(validatedData);
      res.status(201).json(task);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Validation error', details: error.errors });
      }
      this.handleError(res, error, 'Failed to create task');
    }
  };

  update = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      if (!id || typeof id !== 'string') {
        return res.status(400).json({ error: 'Invalid ID' });
      }
      const validatedData = UpdateTaskSchema.parse(req.body);
      const task = await tasksService.update(id, validatedData);
      res.json(task);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Validation error', details: error.errors });
      }
      this.handleError(res, error, 'Failed to update task');
    }
  };

  delete = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      if (!id || typeof id !== 'string') {
        return res.status(400).json({ error: 'Invalid ID' });
      }
      await tasksService.delete(id);
      res.status(204).send();
    } catch (error: any) {
      this.handleError(res, error, 'Failed to delete task');
    }
  };
}

export const tasksController = new TasksController();
