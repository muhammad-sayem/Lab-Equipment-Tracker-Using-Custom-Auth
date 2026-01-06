import { Request, Response } from "express";
import { equipmentServices } from "./equipment.service";

const createEquipment = async (req: Request, res: Response) => {
  try {
    const payload = req.body;
    const result = await equipmentServices.createEquipment(payload);

    res.status(201).json({
      success: true,
      message: "Equipment Created Successfully!!",
      data: result
    });
  }

  catch (error) {
    res.status(400).json({
      success: false,
      data: error
    })
  }
}

const getAllEquipments = async (req: Request, res: Response) => {
  try {
    const result = await equipmentServices.getAllEquipments();
    
    res.status(200).json({
      success: true,
      message: "All Equipments retrived",
      data: result
    });
  }
  catch (error) {
    console.log(error);
    res.status(400).json({
      success: false,
      data: error
    });
  }
}

export const equipmentControllers = {
  createEquipment,
  getAllEquipments
}