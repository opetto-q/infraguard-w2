import type { Request, Response } from "express";
import * as CategoryService from "../services/category.service.js";

// GET /category
export const findAll = async (req: Request, res: Response) => {
  const categories = await CategoryService.findAll();

  return res.status(200).json(categories);
};

// GET /category/:id
export const findById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const category = await CategoryService.findById(id);

  return res.status(200).json(category);
};

// POST /category
export const create = async (req: Request, res: Response) => {
  const category = await CategoryService.create(req.body);

  return res.status(201).json(category);
};

// PUT /category/:id
export const update = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const category = await CategoryService.update(id, req.body);

  return res.status(200).json(category);
};

// DELETE /category/:id
export const remove = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const category = await CategoryService.remove(id);

  return res.status(200).json(category);
};
