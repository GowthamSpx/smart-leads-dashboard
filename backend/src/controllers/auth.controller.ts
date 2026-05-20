import { Request, Response, NextFunction } from 'express';
import jwt, { SignOptions } from 'jsonwebtoken';
import { env } from '../config/env';
import { User } from '../models/User';
import { AppError } from '../utils/AppError';
import { successResponse } from '../utils/apiResponse';

const signToken = (id: string, role: string): string => {
  const options: SignOptions = { expiresIn: env.jwtExpiresIn as SignOptions['expiresIn'] };
  return jwt.sign({ id, role }, env.jwtSecret, options);
};

export const register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { name, email, password, role } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) throw new AppError('Email already registered', 409);

    const user = await User.create({ name, email, password, role });
    const token = signToken(user.id, user.role);

    res.status(201).json(successResponse('Registration successful', {
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    }));
  } catch (error) {
    next(error);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      throw new AppError('Invalid email or password', 401);
    }

    const token = signToken(user.id, user.role);
    res.json(successResponse('Login successful', {
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    }));
  } catch (error) {
    next(error);
  }
};
