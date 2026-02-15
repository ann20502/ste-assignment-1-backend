import { Router } from "express";
import { searchData } from "../controllers/searchController.js";

const searchRouter = Router();

searchRouter.get("/:keys/:values", searchData);

export default searchRouter;