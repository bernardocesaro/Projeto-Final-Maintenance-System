/*
  Warnings:

  - The values [in_maintenance] on the enum `StatusEquipment` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "StatusEquipment_new" AS ENUM ('active', 'preventive', 'maintenance', 'inactive');
ALTER TABLE "public"."Equipment" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Equipment" ALTER COLUMN "status" TYPE "StatusEquipment_new" USING ("status"::text::"StatusEquipment_new");
ALTER TYPE "StatusEquipment" RENAME TO "StatusEquipment_old";
ALTER TYPE "StatusEquipment_new" RENAME TO "StatusEquipment";
DROP TYPE "public"."StatusEquipment_old";
ALTER TABLE "Equipment" ALTER COLUMN "status" SET DEFAULT 'active';
COMMIT;
