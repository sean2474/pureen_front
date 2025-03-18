"use server";

import { PrismaClient } from "@prisma/client";

export const getUserRole = async (email: string) => {
  const prisma = new PrismaClient();
  const user = await prisma.user.findUnique({
    where: { email: email }
  });

  return user?.role;
}