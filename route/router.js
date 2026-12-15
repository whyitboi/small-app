import { Router } from "express";
import * as userController from "../controllers/userControllers.js";

export const router = Router();

router.get("/", userController.getUsername);

router.get("/new", userController.getNewUsername);

router.post("/new", userController.postNewUsername);

router.get("/delete", userController.getDelete);
router.post("/delete", userController.postDelete);
