import type { NextFunction, Request, Response } from "express";
import { searchData as searchDataInRepository } from "../repository/DataRepository.js";

export const searchData = (req: Request, res: Response, next: NextFunction) => {
  try {
    const { keys, values } = req.params;
    let key = Array.isArray(keys) ? keys[0] : keys;
    let value = Array.isArray(values) ? values[0] : values;
    const page = req.query.page ?? 1;
    const pageNo = Number(page);
    // console.log(`${key} | ${value} | ${pageNo}`);
    if (!key || !value || isNaN(pageNo) || pageNo <= 0) { throw new Error("Invalid parameters"); }

    const PAGE_SIZE = 10;
    const offset = (pageNo - 1) * PAGE_SIZE;
    const result = searchDataInRepository(key, value, PAGE_SIZE, offset);
    res.status(200).json(result);
  } catch (error) {
    next(Error);
  }
};
