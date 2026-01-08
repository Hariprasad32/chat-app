import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { JwtPayload } from "../types/jwt";



const protect = (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies.accessToken;

  if (!token) {
    return res.status(401).json({ message: "not authorized" });
  }

  try {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      return res.status(500).json({ message: "jwt secret not defined" });
    }

    const decoded = jwt.verify(token, secret) as JwtPayload;
    console.log("hflafk",decoded)
    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({ message: "Token exipred or invalid" });
  }
};

export default protect;
