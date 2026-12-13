import type { Request, Response } from "express";
import * as QuoteService from "../services/quote.service.js";

// GET /quote
export const findRandom = async (req: Request, res: Response) => {
  const quote = await QuoteService.findRandom();

  return res.status(200).json(quote);
};

// GET /quote/all
export const findAll = async (req: Request, res: Response) => {
  const quotes = await QuoteService.findAll();

  return res.status(200).json(quotes);
};

// GET /quote/:id
export const findById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const quote = await QuoteService.findById(id);

  return res.status(200).json(quote);
};

// GET /quote/category/:categoryId
export const findByCategory = async (req: Request, res: Response) => {
  const categoryId = Number(req.params.categoryId);

  const quotes = await QuoteService.findByCategory(categoryId);

  return res.status(200).json(quotes);
};

// POST /quote
export const create = async (req: Request, res: Response) => {
  const quote = await QuoteService.create(req.body);

  return res.status(201).json(quote);
};

// PUT /quote/:id
export const update = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const quote = await QuoteService.update(id, req.body);

  return res.status(200).json(quote);
};

// DELETE /quote/:id
export const remove = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const quote = await QuoteService.remove(id);

  return res.status(200).json(quote);
};
