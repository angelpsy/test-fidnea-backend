import type { Request, Response } from 'express';
import { registerSchema, loginSchema, refreshSchema } from '../schemas/auth.schema.js';
import { registerUser, loginUser, refreshTokens } from '../services/auth.service.js';

export const register = async (req: Request, res: Response) => {
  try {
    const validatedData = registerSchema.parse(req.body);
    const tokens = await registerUser(validatedData);
    res.status(201).json(tokens);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      res.status(400).json({ error: error.errors });
    } else {
      res.status(400).json({ error: error.message });
    }
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const validatedData = loginSchema.parse(req.body);
    const tokens = await loginUser(validatedData);
    res.json(tokens);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      res.status(400).json({ error: error.errors });
    } else {
      res.status(401).json({ error: error.message });
    }
  }
};

export const refresh = async (req: Request, res: Response) => {
  try {
    const validatedData = refreshSchema.parse(req.body);
    const tokens = await refreshTokens(validatedData.refreshToken);
    res.json(tokens);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      res.status(400).json({ error: error.errors });
    } else {
      res.status(401).json({ error: error.message });
    }
  }
};
