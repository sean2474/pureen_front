-- CreateEnum
CREATE TYPE "LayoutType" AS ENUM ('MAIN', 'ABOUT', 'EFFECT', 'TARGET', 'CAUTION', 'KEYPOINT', 'QNA');

-- AlterTable
ALTER TABLE "Section" ADD COLUMN     "layout" "LayoutType" NOT NULL DEFAULT 'MAIN';
