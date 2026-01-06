import { Router } from "express";
import { equipmentControllers } from "./equipment.controller";
const router = Router();

router.post('/equipments', equipmentControllers.createEquipment);
router.get('/equipments', equipmentControllers.getAllEquipments);

export const equipmentsRoutes = router;