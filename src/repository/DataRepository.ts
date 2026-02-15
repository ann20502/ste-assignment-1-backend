import type { Statement } from "better-sqlite3";
import { db } from "../database/db.js";

export type Data = {
  postId: number,
  id: number,
  name: string,
  email: string,
  body: string
};

const getSearchStatement = (key: string): Statement<any[], Data> => {
  switch(key) {
    case "postId":
      return db.prepare<any[],Data>(`SELECT * FROM DATA WHERE postId like '%' || ? || '%' LIMIT ? OFFSET ?`);

    case "id":
      return db.prepare<any[],Data>(`SELECT * FROM DATA WHERE id like '%' || ? || '%' LIMIT ? OFFSET ?`);

    case "name":
      return db.prepare<any[],Data>(`SELECT * FROM DATA WHERE name like '%' || ? || '%' LIMIT ? OFFSET ?`);

    case "email":
      return db.prepare<any[],Data>(`SELECT * FROM DATA WHERE email like '%' || ? || '%' LIMIT ? OFFSET ?`);

    case "body":
      return db.prepare<any[],Data>(`SELECT * FROM DATA WHERE body like '%' || ? || '%' LIMIT ? OFFSET ?`);

    default:
      throw new Error("Unrecognize search type: " + key);
  }
};

export const searchData = (key: string, keyword: string, pageSize: number, pageOffset: number): Data[] => {
  const stmt = getSearchStatement(key);
  const results = stmt.all(keyword, pageSize, pageOffset);
  return results;
};

export const getPageData = (pageSize: number, pageOffset: number): Data[] => {
  const stmt = db.prepare<any[], Data>(`SELECT * FROM DATA ORDER BY id LIMIT ? OFFSET ?`);
  const results = stmt.all(pageSize, pageOffset);
  if ( !results ) { throw new Error("Error while retrieving page data"); }
  return results;
};

type Count = {
  total: number
}

export const countData = (): Count => {
  const stmt = db.prepare<[], Count>(`SELECT COUNT(*) AS total FROM DATA`);
  const result = stmt.get();
  if ( result == undefined ) { throw new Error("Error while couting data"); }
  return result;
}

export const createData = (dataToCreate: Data[]): void => {
  const insert = db.prepare(`INSERT INTO DATA (postId, id, name, email, body) VALUES (?, ?, ?, ?, ?)`);
  const insertMany = db.transaction((datas: Data[]) => {
    for ( const data of datas ) {
      insert.run(
        data.postId,
        data.id,
        data.name,
        data.email,
        data.body,
      );
    }
  });

  insertMany(dataToCreate);
}
