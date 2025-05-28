/*
  Warnings:

  - You are about to drop the column `type` on the `SubMenu` table. All the data in the column will be lost.
  - Added the required column `title_jp` to the `Category` table without a default value. This is not possible if the table is not empty.
  - Added the required column `type` to the `Category` table without a default value. This is not possible if the table is not empty.
  - Added the required column `name_jp` to the `SubMenu` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Category" ADD COLUMN     "title_jp" TEXT NOT NULL,
ADD COLUMN     "type" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "SubMenu" DROP COLUMN "type",
ADD COLUMN     "name_jp" TEXT NOT NULL;
