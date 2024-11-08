-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Nov 07, 2024 at 03:00 PM
-- Server version: 8.0.30
-- PHP Version: 8.1.10

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `synopec`
--

-- --------------------------------------------------------

--
-- Table structure for table `address`
--

CREATE TABLE `address` (
  `address_id` int NOT NULL,
  `name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `district` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `city` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `address` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `zip_code` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `note` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `label` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` int NOT NULL,
  `createdat` datetime(3) NOT NULL,
  `updatedat` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `address`
--

INSERT INTO `address` (`address_id`, `name`, `phone`, `district`, `city`, `address`, `zip_code`, `note`, `label`, `user_id`, `createdat`, `updatedat`) VALUES
(1, 'Home Address', '01365966524', 'Dhaka', 'Demra', 'Ranimahal, demra, Dhaka', '1361', '', 'Home', 1, '2024-11-03 10:46:57.567', '2024-11-03 10:46:57.567'),
(2, 'Zakaria Ibne Rafiq', '01723456789', 'Dhaka', 'Demra', 'Ranimahal, Sarulia', '1361', 'Office location', 'Office', 1, '2024-11-04 00:48:46.447', '2024-11-04 00:48:46.447'),
(4, 'Mehedi', '01598658474', 'Narayanganj', 'Shiddhirganj', 'Chittagang Road', '1234', 'Amar home address', 'Home', 1, '2024-11-05 13:11:08.121', '2024-11-05 13:11:08.121'),
(5, 'Dummy 1', '01854655946', 'Khulna', 'Khulna', 'khulna alaka bashi', '5698', 'my address', 'Home', 3, '2024-11-07 07:25:08.946', '2024-11-07 07:25:08.946');

-- --------------------------------------------------------

--
-- Table structure for table `cart`
--

CREATE TABLE `cart` (
  `cart_item_id` int NOT NULL,
  `user_id` int NOT NULL,
  `product_id` int NOT NULL,
  `quantity` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `cart`
--

INSERT INTO `cart` (`cart_item_id`, `user_id`, `product_id`, `quantity`) VALUES
(41, 1, 10, 2),
(42, 1, 10, 1);

-- --------------------------------------------------------

--
-- Table structure for table `order`
--

CREATE TABLE `order` (
  `order_id` int NOT NULL,
  `user_id` int NOT NULL,
  `address_id` int NOT NULL,
  `total_price` float NOT NULL,
  `discount` float DEFAULT NULL,
  `shipping_fee` float NOT NULL,
  `order_confirm_date` date DEFAULT NULL,
  `shipped_date` date DEFAULT NULL,
  `out_for_delivery_date` date DEFAULT NULL,
  `delivered_date` date DEFAULT NULL,
  `status` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdat` date NOT NULL,
  `updatedat` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `order`
--

INSERT INTO `order` (`order_id`, `user_id`, `address_id`, `total_price`, `discount`, `shipping_fee`, `order_confirm_date`, `shipped_date`, `out_for_delivery_date`, `delivered_date`, `status`, `createdat`, `updatedat`) VALUES
(5, 1, 4, 24075, 0, 75, '2024-11-06', '2024-11-07', '2024-11-07', '2024-11-13', 'cancelled', '2024-11-05', '2024-11-07'),
(6, 1, 1, 32075, 0, 75, '2024-11-07', '2024-11-07', '2024-11-07', '2024-11-07', 'delivered', '2024-11-05', '2024-11-07'),
(7, 3, 5, 44120, 0, 120, NULL, NULL, '2024-11-07', '2024-11-07', 'delivered', '2024-11-07', '2024-11-07'),
(8, 1, 4, 8120, 0, 120, '2024-11-07', '2024-11-10', '2024-11-10', '2024-11-14', 'confirmed', '2024-11-07', '2024-11-07');

-- --------------------------------------------------------

--
-- Table structure for table `order_item`
--

CREATE TABLE `order_item` (
  `order_item_id` int NOT NULL,
  `order_id` int NOT NULL,
  `product_id` int NOT NULL,
  `quantity` int NOT NULL,
  `price` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `order_item`
--

INSERT INTO `order_item` (`order_item_id`, `order_id`, `product_id`, `quantity`, `price`) VALUES
(5, 5, 10, 3, 4000),
(6, 5, 1, 1, 4000),
(7, 5, 11, 2, 4000),
(8, 6, 1, 1, 4000),
(9, 6, 10, 6, 4000),
(10, 6, 11, 1, 4000),
(11, 7, 1, 2, 4000),
(12, 7, 10, 3, 4000),
(13, 7, 11, 6, 4000),
(14, 8, 10, 2, 4000);

-- --------------------------------------------------------

--
-- Table structure for table `otp`
--

CREATE TABLE `otp` (
  `otp_id` int NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `code` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expireat` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `otp`
--

INSERT INTO `otp` (`otp_id`, `email`, `code`, `expireat`) VALUES
(4, 'wanderlust.zakaria@gmail.com', '341306', '2024-11-07 12:32:14.413');

-- --------------------------------------------------------

--
-- Table structure for table `product`
--

CREATE TABLE `product` (
  `product_id` int NOT NULL,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` varchar(3000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `application` varchar(3000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `price` double NOT NULL,
  `capacity` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `type` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `instock` tinyint(1) NOT NULL DEFAULT '1',
  `img_url` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdat` datetime(3) NOT NULL,
  `updatedat` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `product`
--

INSERT INTO `product` (`product_id`, `name`, `description`, `application`, `price`, `capacity`, `category`, `type`, `instock`, `img_url`, `createdat`, `updatedat`) VALUES
(1, 'JUSTAR J700 SP/GF-6A 0W-20', 'SINOPEC JUSTAR J700 SP/GF-6A 0W-20 Engine Oil is formulated with fully synthetic base oils and high-quality multifunctional additives. It provides excellent oxidation resistance, deposit control, wear protection and fuel economy.', 'Suitable for high-performance petrol, E10, E85, LPG and CNG/LNG passenger cars or SUV, MPV and other light duty vehicles (esp. American and Asian brands), especially engines with various new exhaust emission technologies including GPF/TWC and turbocharging (TGDI/GDI/TFSI), variable valve timing (VVT), double injection, automatic start stop, hybrid power, etc.\r\n\r\n', 4000, '4 Litre', 'Fully Synthetic', 'Car Engine Oils', 1, '/img/thumb/thumb-37.png', '2024-10-31 04:55:33.209', '2024-10-31 04:55:33.209'),
(10, 'JUSTAR J700 A3/B4/SP 5W-40', 'SINOPEC JUSTAR J700 A3/B4/SP 5W-40 Engine Oil is Fully Synthetic engine oil, formulated with high-quality synthetic base oils and a multifunctional additive system for modern, high-performance petrol and light duty diesel-powered vehicles. It provides excellent oxidation resistance, deposit control and wear protection, high-and-low temperature pumping and lubricating protection. It is specially designed to meet the requirements of ACEA A3/B4 for light duty diesel engines; also suitable for petrol engines that require an API SP/SN quality oil.', 'Suitable for lubrication of European, American, Asian brand petrol and diesel passenger cars, SUV, MPV and other light duty vehicles without GPF/DPF, especially with the new technologies such as turbocharging (TGDI/GDI/TFSI, etc.), variable timing valve (VVT, etc.), double injection, automatic start stop, etc.\r\n', 4000, '4 Litres', 'Fully Synthetic', 'Car Engine Oils', 1, '/img/thumb/thumb-37.png', '2024-10-31 13:55:54.000', '2024-10-31 13:55:54.000'),
(11, 'JUSTAR J600 SP/GF-6A 5W-20', 'SINOPEC JUSTAR J600 SP/GF-6A 5W-20 Engine Oil is with synthetic technology base oils and high-quality multifunctional additives. It provides excellent oxidation resistance, and protects the engine from coking deposits and wear. It also can help to achieve better fuel economy.', 'Suitable for high-performance petrol, E10, E85, LPG and CNG/LNG passenger cars or SUV, MPV and other light duty vehicles, especially engines with various new exhaust emission technologies including GPF/TWC and turbocharging (TGDI/GDI/TFSI), variable valve timing (VVT), double injection, automatic start stop, hybrid power, etc.\r\n', 4000, '4 Litres', 'Fully Synthetic', 'Car Engine Oils', 1, '/img/thumb/thumb-37.png', '2024-10-31 14:00:42.000', '2024-10-31 14:00:42.000');

-- --------------------------------------------------------

--
-- Table structure for table `product_data`
--

CREATE TABLE `product_data` (
  `data_id` int NOT NULL,
  `product_id` int NOT NULL,
  `name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `method` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `results` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `product_data`
--

INSERT INTO `product_data` (`data_id`, `product_id`, `name`, `method`, `results`) VALUES
(1, 1, 'Kinematic viscosity @40°C , mm²/s', 'ASTM D445', '46.50'),
(2, 1, 'Kinematic viscosity @100°C, mm²/s', 'ASTM D445', '8.82'),
(3, 1, 'Viscosity Index', 'ASTM D2270', '173'),
(4, 1, 'Low Temperature Pumpability(MRV) @-40°C, mPa.s', 'ASTM D4684', '26400'),
(5, 1, 'Pour point, °C', 'ASTM D97', '-42'),
(6, 1, 'Flash point (COC), °C', 'ASTM D92', '224'),
(7, 1, 'Density @ 15°C, kg/l ', 'ASTM D4052', '0.843\r\n');

-- --------------------------------------------------------

--
-- Table structure for table `product_specification`
--

CREATE TABLE `product_specification` (
  `spec_id` int NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` varchar(3000) COLLATE utf8mb4_unicode_ci NOT NULL,
  `product_id` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `product_specification`
--

INSERT INTO `product_specification` (`spec_id`, `name`, `value`, `product_id`) VALUES
(1, 'API Service Classification', 'SP; SN PLUS(RC)', 1),
(2, 'ILSAC', 'GF-6A', 1),
(3, 'OEM Specifications', 'GM Dexos1 Gen3;Chrysler MS6395;Ford WSS-M2C962-A1;Ford WSS-M2C947-B1', 1);

-- --------------------------------------------------------

--
-- Table structure for table `user`
--

CREATE TABLE `user` (
  `user_id` int NOT NULL,
  `firstname` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `lastname` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `isadmin` tinyint(1) NOT NULL DEFAULT '0',
  `createdat` datetime(3) NOT NULL,
  `updatedat` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `user`
--

INSERT INTO `user` (`user_id`, `firstname`, `lastname`, `email`, `phone`, `password`, `isadmin`, `createdat`, `updatedat`) VALUES
(1, 'Zakaria ', 'Ibne Rafiq', 'iambatman.iab@gmail.com', '01823456789', '$2b$10$qBaKGUty41QyieKs7U6glOUETAtROdGuib4sPpxDW4uc7rBG/XzD2', 0, '2024-10-31 03:08:21.106', '2024-10-31 03:08:21.106'),
(2, 'Ami', 'Nigga', 'dev.hossain.mehedi@gmail.com', '01359654464', '$2b$10$QZpUaDz6JydrczdoALVgPuAmpPXU5DcBTCUn8c.m6qyY2efUAM/R6', 1, '2024-11-06 15:04:44.751', '2024-11-06 15:04:44.751'),
(3, 'Dummy 1', 'User 1', 'bixifex461@inikale.com', '01847856923', '$2b$10$HT8TbQFZ/kEzSo8fbdU9KOGPxq1.be6Dk0FBePb/RxyrDwGaUtVTO', 0, '2024-11-07 07:24:06.150', '2024-11-07 07:24:06.150');

-- --------------------------------------------------------

--
-- Table structure for table `_prisma_migrations`
--

CREATE TABLE `_prisma_migrations` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `checksum` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `finished_at` datetime(3) DEFAULT NULL,
  `migration_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `logs` text COLLATE utf8mb4_unicode_ci,
  `rolled_back_at` datetime(3) DEFAULT NULL,
  `started_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `applied_steps_count` int UNSIGNED NOT NULL DEFAULT '0'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `_prisma_migrations`
--

INSERT INTO `_prisma_migrations` (`id`, `checksum`, `finished_at`, `migration_name`, `logs`, `rolled_back_at`, `started_at`, `applied_steps_count`) VALUES
('c12822cb-65e8-4411-9bcf-bc823b81c230', '9be6259f0acfd6a8a0be3efb2278f11c38eec2afe461e62c3e99bbb19ba37b81', '2024-10-31 02:52:22.129', '20241031025222_init', NULL, NULL, '2024-10-31 02:52:22.035', 1);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `address`
--
ALTER TABLE `address`
  ADD PRIMARY KEY (`address_id`),
  ADD KEY `Address_user_id_fkey` (`user_id`);

--
-- Indexes for table `cart`
--
ALTER TABLE `cart`
  ADD PRIMARY KEY (`cart_item_id`),
  ADD KEY `product_id` (`product_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `order`
--
ALTER TABLE `order`
  ADD PRIMARY KEY (`order_id`),
  ADD KEY `address_id` (`address_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `order_item`
--
ALTER TABLE `order_item`
  ADD PRIMARY KEY (`order_item_id`),
  ADD KEY `order_id` (`order_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `otp`
--
ALTER TABLE `otp`
  ADD PRIMARY KEY (`otp_id`);

--
-- Indexes for table `product`
--
ALTER TABLE `product`
  ADD PRIMARY KEY (`product_id`);

--
-- Indexes for table `product_data`
--
ALTER TABLE `product_data`
  ADD PRIMARY KEY (`data_id`),
  ADD KEY `Product_data_product_id_fkey` (`product_id`);

--
-- Indexes for table `product_specification`
--
ALTER TABLE `product_specification`
  ADD PRIMARY KEY (`spec_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`user_id`);

--
-- Indexes for table `_prisma_migrations`
--
ALTER TABLE `_prisma_migrations`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `address`
--
ALTER TABLE `address`
  MODIFY `address_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `cart`
--
ALTER TABLE `cart`
  MODIFY `cart_item_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=48;

--
-- AUTO_INCREMENT for table `order`
--
ALTER TABLE `order`
  MODIFY `order_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `order_item`
--
ALTER TABLE `order_item`
  MODIFY `order_item_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `otp`
--
ALTER TABLE `otp`
  MODIFY `otp_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `product`
--
ALTER TABLE `product`
  MODIFY `product_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `product_data`
--
ALTER TABLE `product_data`
  MODIFY `data_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `product_specification`
--
ALTER TABLE `product_specification`
  MODIFY `spec_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `user`
--
ALTER TABLE `user`
  MODIFY `user_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `address`
--
ALTER TABLE `address`
  ADD CONSTRAINT `Address_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

--
-- Constraints for table `cart`
--
ALTER TABLE `cart`
  ADD CONSTRAINT `cart_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `product` (`product_id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  ADD CONSTRAINT `cart_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE RESTRICT ON UPDATE RESTRICT;

--
-- Constraints for table `order`
--
ALTER TABLE `order`
  ADD CONSTRAINT `order_ibfk_1` FOREIGN KEY (`address_id`) REFERENCES `address` (`address_id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  ADD CONSTRAINT `order_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE RESTRICT ON UPDATE RESTRICT;

--
-- Constraints for table `order_item`
--
ALTER TABLE `order_item`
  ADD CONSTRAINT `order_item_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `order` (`order_id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  ADD CONSTRAINT `order_item_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `product` (`product_id`) ON DELETE RESTRICT ON UPDATE RESTRICT;

--
-- Constraints for table `product_data`
--
ALTER TABLE `product_data`
  ADD CONSTRAINT `Product_data_product_id_fkey` FOREIGN KEY (`product_id`) REFERENCES `product` (`product_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

--
-- Constraints for table `product_specification`
--
ALTER TABLE `product_specification`
  ADD CONSTRAINT `product_specification_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `product` (`product_id`) ON DELETE RESTRICT ON UPDATE RESTRICT;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
