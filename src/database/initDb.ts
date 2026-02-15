import { db } from "./db.js";

const initTables = () => {
  db.exec(`DROP TABLE IF EXISTS DATA`);
  db.exec(`
    CREATE TABLE DATA (
      postId INT NOT NULL,
      id INT NOT NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      body TEXT NOT NULL
    )
  `);
};

export { initTables };