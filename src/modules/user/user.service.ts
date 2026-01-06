import { User } from "../../generated/prisma/client";
import { prisma } from "../../lib/prisma";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';

const createUser = async (data: User) => {
  const hashedPassword = await bcrypt.hash(data.password, 10);

  const result = await prisma.user.create({
    data: {
      ...data,
      password: hashedPassword
    }
  });
  
  return result;
}

const loginUser = async (email: string, password: string) => {

  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) {
    throw new Error("User Not Found");
  }

  const isPassMatched = await bcrypt.compare(password, user.password);

  if (!isPassMatched) {
    throw new Error("Password didn't match");
  }

  const token = jwt.sign(
    { id: user.id, name: user.name, email: user.email, role: user.role },
    process.env.JWT_SECRET as string,
    { expiresIn: "7d" }
  );

  return { token, user };
}

export const userServices = {
  createUser,
  loginUser
}