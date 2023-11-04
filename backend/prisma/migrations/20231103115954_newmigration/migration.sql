/*
  Warnings:

  - You are about to drop the column `student_id` on the `participants` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[title]` on the table `events` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[cus_reg]` on the table `requests` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `age` to the `participants` table without a default value. This is not possible if the table is not empty.
  - Added the required column `dob` to the `participants` table without a default value. This is not possible if the table is not empty.
  - Added the required column `position` to the `participants` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sport` to the `participants` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `participants` DROP FOREIGN KEY `participants_student_id_fkey`;

-- DropIndex
DROP INDEX `participants_event_id_student_id_key` ON `participants`;

-- AlterTable
ALTER TABLE `participants` DROP COLUMN `student_id`,
    ADD COLUMN `age` INTEGER NOT NULL,
    ADD COLUMN `dob` VARCHAR(191) NOT NULL,
    ADD COLUMN `position` VARCHAR(191) NOT NULL,
    ADD COLUMN `sport` VARCHAR(191) NOT NULL;

-- CreateTable
CREATE TABLE `dummy_data` (
    `cus_reg` VARCHAR(225) NOT NULL,
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `full_name` VARCHAR(225) NOT NULL,
    `batch` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE UNIQUE INDEX `events_title_key` ON `events`(`title`);

-- CreateIndex
CREATE UNIQUE INDEX `requests_cus_reg_key` ON `requests`(`cus_reg`);

-- AddForeignKey
ALTER TABLE `dummy_data` ADD CONSTRAINT `dummy_data_cus_reg_fkey` FOREIGN KEY (`cus_reg`) REFERENCES `requests`(`cus_reg`) ON DELETE RESTRICT ON UPDATE CASCADE;
