import { UseageLog } from "../../generated/prisma/client";
import { prisma } from "../../lib/prisma";


// Create Usage Log //
const createUseageLog = async (payload: UseageLog, userId: string) => {
  const result = await prisma.useageLog.create({
    data: {
      ...payload,
      userId
    }

  });
  return result;
}

// Get All Usage Logs //
const getAlluseageLogs = async () => {
  const result = await prisma.useageLog.findMany({
    include: {
      user: {
        select: {
          name: true
        }
      },
      equipment: {
        select: {
          name: true
        }
      }
    }
  });
  return result;
}

// UpdateUseageLog //
const updateUsageLog = async (id: string) => {
    const result = await prisma.useageLog.update({
      where: { id },
      data: {
        endTime: new Date()
      }
    });
    
    return result;
}

export const UseageLogServices = {
  createUseageLog,
  getAlluseageLogs,
  updateUsageLog
}