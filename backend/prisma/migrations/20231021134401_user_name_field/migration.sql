/*
  Warnings:

  - A unique constraint covering the columns `[user_name]` on the table `users` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE `users` ADD COLUMN `user_name` VARCHAR(191) NULL,
    MODIFY `email` VARCHAR(191) NULL,
    MODIFY `role` ENUM('admin', 'moderator', 'student') NOT NULL DEFAULT 'student';

-- CreateIndex
CREATE UNIQUE INDEX `users_user_name_key` ON `users`(`user_name`);
