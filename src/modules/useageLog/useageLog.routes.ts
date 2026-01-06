import { Router } from "express";
import { useageLogControllers } from "./useageLog.controller";
import auth from "../../middleware/auth";
import { Roles } from "../../generated/prisma/enums";
const router = Router();

router.post('/useagelogs', auth(), useageLogControllers.createUseageLog);
router.get('/useagelogs',  useageLogControllers.getAlluseageLogs);
router.patch('/useagelogs/:id', auth(), useageLogControllers.UpdateUseageLog);

export const useageLogRoutes = router;