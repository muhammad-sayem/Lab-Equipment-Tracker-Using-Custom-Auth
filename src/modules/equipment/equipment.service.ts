import { Equipment } from "../../generated/prisma/client";
import { prisma } from "../../lib/prisma";

const createEquipment = async(payload: Equipment) => {
  const result = await prisma.equipment.create({
    data: payload as any
  })
  return result;
}

const getAllEquipments = async() => {
  const result = await prisma.equipment.findMany({});
  return result;
}

export const equipmentServices = {
  createEquipment,
  getAllEquipments
}