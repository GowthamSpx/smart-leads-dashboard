import { NextFunction, Request, Response } from 'express';
import { FilterQuery } from 'mongoose';
import { Lead, ILead, LeadSource, LeadStatus } from '../models/Lead';
import { AppError } from '../utils/AppError';
import { successResponse } from '../utils/apiResponse';

interface LeadQuery {
  status?: LeadStatus;
  source?: LeadSource;
  search?: string;
  sort?: 'latest' | 'oldest';
  page?: string;
}

export const createLead = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user) throw new AppError('Unauthorized', 401);
    const lead = await Lead.create({ ...req.body, createdBy: req.user.id });
    res.status(201).json(successResponse('Lead created successfully', lead));
  } catch (error) {
    next(error);
  }
};

export const getLeads = async (req: Request<unknown, unknown, unknown, LeadQuery>, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { status, source, search, sort = 'latest' } = req.query;
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = 10;
    const skip = (page - 1) * limit;

    const filter: FilterQuery<ILead> = {};
    if (status) filter.status = status;
    if (source) filter.source = source;
    if (search?.trim()) {
      filter.$or = [
        { name: { $regex: search.trim(), $options: 'i' } },
        { email: { $regex: search.trim(), $options: 'i' } }
      ];
    }

    const sortOrder = sort === 'oldest' ? 1 : -1;
    const [leads, total] = await Promise.all([
      Lead.find(filter).sort({ createdAt: sortOrder }).skip(skip).limit(limit),
      Lead.countDocuments(filter)
    ]);

    res.json(successResponse('Leads fetched successfully', {
      leads,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page * limit < total,
        hasPrevPage: page > 1
      }
    }));
  } catch (error) {
    next(error);
  }
};

export const getLeadById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) throw new AppError('Lead not found', 404);
    res.json(successResponse('Lead fetched successfully', lead));
  } catch (error) {
    next(error);
  }
};

export const updateLead = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!lead) throw new AppError('Lead not found', 404);
    res.json(successResponse('Lead updated successfully', lead));
  } catch (error) {
    next(error);
  }
};

export const deleteLead = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) throw new AppError('Lead not found', 404);
    res.json(successResponse('Lead deleted successfully'));
  } catch (error) {
    next(error);
  }
};
