import { Router } from "express";
import { useageLogControllers } from "./useageLog.controller";
import auth from "../../middleware/auth";
const router = Router();

router.post('/useagelogs', auth(), useageLogControllers.createUseageLog);
router.get('/useagelogs',  useageLogControllers.getAlluseageLogs);
router.patch('/useagelogs/:id', auth(), useageLogControllers.UpdateUseageLog);

export const useageLogRoutes = router;