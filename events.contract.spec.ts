import request from "supertest";
import { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { AppModule } from "../src/app.module";

describe("Events API contract", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix("api");
    await app.init();
  });

  afterAll(async () => app?.close());

  it("GET /api/events returns an array", async () => {
    const response = await request(app.getHttpServer()).get("/api/events").expect(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it("GET /api/events/:id returns 404 for an unknown event", async () => {
    await request(app.getHttpServer())
      .get("/api/events/64b000000000000000000000")
      .expect(404);
  });
});
