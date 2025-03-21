/*
  Warnings:

  - The values [LIST] on the enum `ContentType` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `order` on the `Content` table. All the data in the column will be lost.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "ContentType_new" AS ENUM ('TITLE', 'SUB_TITLE', 'TEXT', 'IMAGE', 'STEPS');
ALTER TABLE "Content" ALTER COLUMN "contentType" TYPE "ContentType_new" USING ("contentType"::text::"ContentType_new");
ALTER TYPE "ContentType" RENAME TO "ContentType_old";
ALTER TYPE "ContentType_new" RENAME TO "ContentType";
DROP TYPE "ContentType_old";
COMMIT;

-- AlterTable
ALTER TABLE "Content" DROP COLUMN "order",
ADD COLUMN     "imageUrls" TEXT[],
ADD COLUMN     "mbImageUrls" TEXT[];
