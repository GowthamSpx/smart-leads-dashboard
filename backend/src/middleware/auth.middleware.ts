import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { User, Role } from '../models/User';
import { AppError } from '../utils/AppError';

interface JwtPayload {
  id: string;
  role: Role;
}

export const protect = async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.split(' ')[1] : undefined;

    if (!token) throw new AppError('Authentication token missing', 401);

    const decoded = jwt.verify(token, env.jwtSecret) as JwtPayload;
    const user = await User.findById(decoded.id).select('_id role');

    if (!user) throw new AppError('User no longer exists', 401);

    req.user = { id: user.id, role: user.role };
    next();
  } catch (error) {
    next(error);
  }
};

export const authorize = (...roles: Role[]) => (req: Request, _res: Response, next: NextFunction): void => {
  if (!req.user || !roles.includes(req.user.role)) {
    next(new AppError('You are not allowed to perform this action', 403));
    return;
  }
  next();
};
