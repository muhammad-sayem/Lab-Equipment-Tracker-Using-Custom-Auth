import { Router } from "express";
import { userController } from "./user.controller";
const router = Router();

router.post('/users/register', userController.createUser);
router.post('/users/login', userController.loginUser);

export const userRoutes = router;