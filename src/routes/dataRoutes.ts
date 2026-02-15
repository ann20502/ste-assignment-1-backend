import { Router } from "express";
import { getPage } from "../controllers/dataController.js";

const dataRouter = Router();

dataRouter.get("/", getPage);

export default dataRouter;