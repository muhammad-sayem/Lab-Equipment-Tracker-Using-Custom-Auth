import { Request, Response } from "express";
import { userServices } from "./user.service";

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userServices.createUser(req.body);

    res.status(201).json({
      success: true,
      message: "User Created Successfully!!",
      data: result
    })
  }

  catch (error) {
    res.status(400).json({
      success: false,
      error: error
    })
  }
}

const loginUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    const result = await userServices.loginUser(email, password);

    res.status(200).json({
      success: true,
      message: "Logged In Successfully!!",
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

export const userController = {
  createUser,
  loginUser
}