-- AlterTable
ALTER TABLE "User" ADD COLUMN     "token" INTEGER,
ADD COLUMN     "tokenExpiration" TIMESTAMP(3);
