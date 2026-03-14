-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 14-03-2026 a las 17:35:46
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `taller_motos_db`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `vehiculos`
--

CREATE TABLE `vehiculos` (
  `id_vehiculos` int(11) NOT NULL,
  `placa_vehiculo` varchar(45) DEFAULT NULL,
  `descripocion_vehiculo` varchar(100) DEFAULT NULL,
  `cilindraje_vehiculo` int(11) DEFAULT NULL,
  `marca_vehiculo` varchar(45) DEFAULT NULL,
  `modelo_vehiculo` varchar(45) DEFAULT NULL,
  `fotografia_vehiculo` varchar(200) DEFAULT NULL,
  `observaciones` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

--
-- Volcado de datos para la tabla `vehiculos`
--

INSERT INTO `vehiculos` (`id_vehiculos`, `placa_vehiculo`, `descripocion_vehiculo`, `cilindraje_vehiculo`, `marca_vehiculo`, `modelo_vehiculo`, `fotografia_vehiculo`, `observaciones`) VALUES
(2, '334-zte', 'Moto amarilla con verde cilindraje medio ', 250, 'honda', '2022', 'foto.jpg', 'Repotenciada, con daños en las direccionales'),
(3, '333-mwb', 'klslslaaaaaaaaaaaaa', 150, 'nkd', '2024', 'foto.jpg', 'closs reventado'),
(4, '778.rtc', 'Moto naranja con negro alto cilindraje ', 650, 'bmw', '2025', 'foto.jpg', 'Daños en la llanta trasera'),
(5, '999-lhj', 'Moto de prubeas color prueba honda hero ', 150, 'honda', '2022', 'foto.jpg', 'golpe en el hisosto');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `vehiculos`
--
ALTER TABLE `vehiculos`
  ADD PRIMARY KEY (`id_vehiculos`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `vehiculos`
--
ALTER TABLE `vehiculos`
  MODIFY `id_vehiculos` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
