import { Request, Response } from "express";
import { UseageLogServices } from "./useageLog.service";

const createUseageLog = async (req: Request, res: Response) => {
  console.log(req.user);
  try {
    const payload = req.body;
    const userId = req.user.id;
    const result = await UseageLogServices.createUseageLog(payload, userId);

    res.status(201).json({
      success: true,
      message: "New Useage Log Created Successfully!!",
      data: result
    });
  }

  catch (error) {
    res.status(400).json({
      success: false,
      data: error
    });
  }
}

const getAlluseageLogs = async (req: Request, res: Response) => {
  try {
    const result = await UseageLogServices.getAlluseageLogs();

    res.status(200).json({
      success: true,
      message: "All Useage Logs retrived successfully!!",
      data: result
    });
  }
  catch (error) {
    res.status(200).json({
      success: false,
      data: error
    })
  }
}

const UpdateUseageLog = async (req: Request, res: Response) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Not Found"
    })
  }

  try {
    const result = await UseageLogServices.updateUsageLog(id);

    res.status(200).json({
      success: true,
      message: "Useage Log Updated Successfully!!",
      data: result
    });
  }

  catch(error){
    res.status(400).json({
      success: false,
      message: "Something Went Wrong",
      data: error
    });
  }

}

export const useageLogControllers = {
  createUseageLog,
  getAlluseageLogs,
  UpdateUseageLog
}