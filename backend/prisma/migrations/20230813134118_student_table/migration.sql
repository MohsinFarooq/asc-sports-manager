/*
  Warnings:

  - You are about to drop the column `role` on the `users` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `users` DROP COLUMN `role`;

-- CreateTable
CREATE TABLE `students`
(
    `id`            VARCHAR(191) NOT NULL,
    `email`         VARCHAR(191) NOT NULL,
    `hash`          VARCHAR(191) NOT NULL,
    `full_name`     VARCHAR(191) NOT NULL,
    `parentage`     VARCHAR(191) NOT NULL,
    `gender`        ENUM('male', 'female') NOT NULL,
    `mobile_number` VARCHAR(191) NOT NULL,
    `address`       VARCHAR(191) NOT NULL,
    `cus_reg`       VARCHAR(191) NOT NULL,
    `roll_number`   VARCHAR(191) NOT NULL,
    `course`        VARCHAR(191) NOT NULL,
    `dob`           VARCHAR(191) NOT NULL,
    `batch`         INTEGER      NOT NULL,
    `user_id`       VARCHAR(191) NOT NULL,
    `created_at`    DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP (3),
    `updated_at`    DATETIME(3) NOT NULL,

    UNIQUE INDEX `students_email_key`(`email`),
    UNIQUE INDEX `students_user_id_key`(`user_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `students`
    ADD CONSTRAINT `students_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
