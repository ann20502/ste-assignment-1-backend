import type { NextFunction, Request, Response } from "express";
import { createData, type Data } from "../repository/DataRepository.js";
import { parse } from "csv-parse/sync";

type UploadedData = {
  postId: string,
  id: string,
  name: string,
  email: string,
  body: string
};

export const uploadData = (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.file) { throw new Error("Invalid parameters"); }
    const content = req.file.buffer.toString();

    if (!req.file.originalname.endsWith(".csv")) { throw new Error("Invalid file"); }

    const records = parse<UploadedData>(content, { columns: true, bom: true });
    let datas = transform(records);
    // console.log("record found: ", datas);
    createData(datas);
    res.status(200).json({});
  } catch (error) {
    next(Error);
  }
}

const transform = (uploads: UploadedData[]): Data[] => {
  return uploads.map(
    upload => {
      return {
        postId: Number(upload.postId),
        id: Number(upload.id),
        name: upload.name,
        email: upload.email,
        body: upload.body
      }
    }
  );
}
