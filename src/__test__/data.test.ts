import { beforeAll, describe, expect, it } from "@jest/globals";
import supertest from "supertest";
import app from "../app.js";
import { createData, type Data } from "../repository/DataRepository.js";
import path from "node:path";

beforeAll(() => {
  const datas: Data[] = [];
  for (var i = 1; i <= 12; i++) {
    datas.push(
      {
        postId: 999,
        id: i,
        name: "name",
        email: "email",
        body: "body"
      }
    );
  }
  createData(datas);
});

describe('GET /data', () => {
  it("Success when no param", async () => {
    const response = await supertest(app).get("/data").send();
    expect(response.status).toBe(200);
  });

  it("Success when 'page' >= 1", async () => {
    const response = await supertest(app).get("/data?page=1").send();
    expect(response.status).toBe(200);
  });

  it("Fail when 'page' = 0", async () => {
    const response = await supertest(app).get("/data?page=0").send();
    expect(response.status).toBe(500);
  });

  it("Fail when negative 'page'", async () => {
    const response = await supertest(app).get("/data?page=-1").send();
    expect(response.status).toBe(500);
  });

  it("Fail when non-numeric 'page'", async () => {
    const response = await supertest(app).get("/data?page=abc").send();
    expect(response.status).toBe(500);
  });

  it("receive 10 out of 12 records", async () => {
    const response = await supertest(app).get("/data").send();
    expect(response.body).toHaveLength(10);
  });

  it("receive 2 out of 12 records", async () => {
    const response = await supertest(app).get("/data?page=2").send();
    expect(response.body).toHaveLength(2);
  });

  it("receive 0 out of 12 records", async () => {
    const response = await supertest(app).get("/data?page=3").send();
    expect(response.body).toHaveLength(0);
  });
});

describe('GET /search', () => {
  it("Fail when invalid key", async () => {
    const response = await supertest(app).get("/search/k/v").send();
    expect(response.status).toBe(500);
  });

  it("Success when valid key", async () => {
    const response = await supertest(app).get("/search/postId/v").send();
    expect(response.status).toBe(200);
  });

  it("404 when empty value", async () => {
    const response = await supertest(app).get("/search/postId/").send();
    expect(response.status).toBe(404);
  });

  it("known name search", async () => {
    const response = await supertest(app).get("/search/name/name").send();
    expect(response.body).toHaveLength(10);
  });

  it("unknown name search", async () => {
    const response = await supertest(app).get("/search/name/zzz").send();
    expect(response.body).toHaveLength(0);
  });

  it("known email search", async () => {
    const response = await supertest(app).get("/search/email/email").send();
    expect(response.body).toHaveLength(10);
  });

  it("unknown email search", async () => {
    const response = await supertest(app).get("/search/email/zzz").send();
    expect(response.body).toHaveLength(0);
  });

  it("known body search", async () => {
    const response = await supertest(app).get("/search/body/dy?page=2").send();
    expect(response.body).toHaveLength(2);
  });

  it("unknown body search", async () => {
    const response = await supertest(app).get("/search/body/zzz").send();
    expect(response.body).toHaveLength(0);
  });
})

describe('POST /upload', () => {
  it("Fail when no file", async () => {
    const response = await supertest(app).post("/upload");
    expect(response.status).toBe(500);
  });

  it("Fail when unrecognize file extension", async () => {
    const response =
      await supertest(app)
        .post("/upload")
        .attach("data", path.resolve(import.meta.dirname, 'assets/invalid-ext.txt'));

    expect(response.status).toBe(500);
  });

  it("No record when header missing", async () => {
    const response =
      await supertest(app)
        .post("/upload")
        .attach("data", path.resolve(import.meta.dirname, 'assets/missing-header.csv'));

    expect(response.status).toBe(200);

    const nextResponse = await supertest(app).get("/data?page=2").send();
    expect(nextResponse.body).toHaveLength(2);
  });

  it("Success with valid file", async () => {
    const response =
      await supertest(app)
        .post("/upload")
        .attach("data", path.resolve(import.meta.dirname, 'assets/valid.csv'));

    expect(response.status).toBe(200);

    const nextResponse = await supertest(app).get("/data?page=2").send();
    expect(nextResponse.body).toHaveLength(3);
  });
});