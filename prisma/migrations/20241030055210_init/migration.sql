/*
  Warnings:

  - You are about to drop the column `user_id` on the `otp` table. All the data in the column will be lost.
  - Added the required column `email` to the `Otp` table without a default value. This is not possible if the table is not empty.
  - Added the required column `application` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `img_url` to the `Product` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `otp` DROP FOREIGN KEY `OTP_user_id_fkey`;

-- AlterTable
ALTER TABLE `otp` DROP COLUMN `user_id`,
    ADD COLUMN `email` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `product` ADD COLUMN `acea_classnamification` VARCHAR(191) NULL,
    ADD COLUMN `api_service_classnamification` VARCHAR(191) NULL,
    ADD COLUMN `application` VARCHAR(191) NOT NULL,
    ADD COLUMN `img_url` VARCHAR(191) NOT NULL,
    ADD COLUMN `oem_specifications` VARCHAR(191) NULL;

-- CreateTable
CREATE TABLE `Product_data` (
    `data_id` INTEGER NOT NULL AUTO_INCREMENT,
    `product_id` INTEGER NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `method` VARCHAR(191) NOT NULL,
    `results` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`data_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Product_data` ADD CONSTRAINT `Product_data_product_id_fkey` FOREIGN KEY (`product_id`) REFERENCES `Product`(`product_id`) ON DELETE RESTRICT ON UPDATE CASCADE;
