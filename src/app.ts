import express from "express";
import cors from "cors";
import { userRoutes } from "./modules/user/user.routes";
import { equipmentsRoutes } from "./modules/equipment/equipment.routes";
import { useageLogRoutes } from "./modules/useageLog/useageLog.routes";

const app = express();

app.use(express.json());
app.use(cors());

app.use('/api/v1', userRoutes);
app.use('/api/v1', equipmentsRoutes);
app.use('/api/v1', useageLogRoutes);

export default app;