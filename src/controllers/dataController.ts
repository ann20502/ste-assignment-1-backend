import type { NextFunction, Request, Response } from "express";
import { getPageData } from "../repository/DataRepository.js";

export const getPage = (req: Request, res: Response, next: NextFunction) => {

  try {
    const page = req.query.page ?? 1;
    const pageNo = Number(page);
    if (isNaN(pageNo) || pageNo <= 0) { throw new Error("Invalid parameters"); }

    const PAGE_SIZE = 10;
    const offset = (pageNo - 1) * PAGE_SIZE;
    const result = getPageData(PAGE_SIZE, offset);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }

};
