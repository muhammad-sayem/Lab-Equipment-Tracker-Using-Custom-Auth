import { Roles } from "../generated/prisma/enums";
import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from 'jsonwebtoken';

declare global {
  namespace Express {
    interface Request {
      user: JwtPayload
    }
  }
}

const auth = (roles?: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      res.status(401).json({
        success: false,
        message: "Unauthorized!!"
      })
    };

    try {
      const decoded = jwt.verify(token as string, process.env.JWT_SECRET as string);

      // console.log({ decoded });

      if (!decoded) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized!!"
        })
      };

      req.user = decoded as JwtPayload;    // Setting up the user globally //

      if (roles && !roles.includes(req.user.role)) {
        return res.status(403).json({
          success: false,
          message: "Forbidden!!"
        })
      }

      next();
    }
    catch (error) {
      console.log(error);
    }
  }
}

export default auth;