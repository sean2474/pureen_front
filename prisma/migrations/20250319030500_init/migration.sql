/*
  Warnings:

  - You are about to drop the `Content` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "TextContentType" AS ENUM ('TITLE', 'SUB_TITLE', 'TEXT', 'LIST');

-- CreateEnum
CREATE TYPE "ImageContentType" AS ENUM ('IMAGE', 'STEPS');

-- DropForeignKey
ALTER TABLE "Content" DROP CONSTRAINT "Content_subMenuId_fkey";

-- DropTable
DROP TABLE "Content";

-- DropEnum
DROP TYPE "ContentType";

-- CreateTable
CREATE TABLE "TextContent" (
    "id" TEXT NOT NULL,
    "order" INTEGER NOT NULL,
    "subMenuId" TEXT NOT NULL,
    "contentType" "TextContentType" NOT NULL,
    "data_ko" TEXT,
    "data_en" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TextContent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ImageContent" (
    "id" TEXT NOT NULL,
    "order" INTEGER NOT NULL,
    "subMenuId" TEXT NOT NULL,
    "contentType" "ImageContentType" NOT NULL,
    "imageUrls" TEXT[],
    "mbImageUrls" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ImageContent_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "TextContent" ADD CONSTRAINT "TextContent_subMenuId_fkey" FOREIGN KEY ("subMenuId") REFERENCES "SubMenu"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ImageContent" ADD CONSTRAINT "ImageContent_subMenuId_fkey" FOREIGN KEY ("subMenuId") REFERENCES "SubMenu"("id") ON DELETE CASCADE ON UPDATE CASCADE;
