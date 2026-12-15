import { Router } from "express";
import * as userController from "../controllers/userControllers.js";

export const router = Router();

router.get("/", userController.getUsername);
router.get("/", userController.posttUsernameBySearchString);

router.get("/new", userController.getNewUsername);

router.post("/new", userController.postNewUsername);
