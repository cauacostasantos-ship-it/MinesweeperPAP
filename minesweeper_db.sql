-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Tempo de geração: 18-Maio-2026 às 23:37
-- Versão do servidor: 10.4.32-MariaDB
-- versão do PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Banco de dados: `minesweeper_db`
--

-- --------------------------------------------------------

--
-- Estrutura da tabela `rank_dificil`
--

CREATE TABLE `rank_dificil` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `tempo` int(11) NOT NULL,
  `data_jogo` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estrutura da tabela `rank_facil`
--

CREATE TABLE `rank_facil` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `tempo` int(11) NOT NULL,
  `data_jogo` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Extraindo dados da tabela `rank_facil`
--

INSERT INTO `rank_facil` (`id`, `user_id`, `tempo`, `data_jogo`) VALUES
(8, 5, 19, '2026-05-18 08:45:51'),
(9, 6, 30, '2026-05-18 15:08:58'),
(10, 7, 45, '2026-05-18 17:28:10'),
(11, 8, 37, '2026-05-18 17:35:07');

-- --------------------------------------------------------

--
-- Estrutura da tabela `rank_medio`
--

CREATE TABLE `rank_medio` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `tempo` int(11) NOT NULL,
  `data_jogo` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estrutura da tabela `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Extraindo dados da tabela `users`
--

INSERT INTO `users` (`id`, `username`, `password_hash`, `created_at`) VALUES
(5, 'Cauã', '$2y$10$.ahZHkinNM0ziN6O8goRZuhtr.H1NZ6sXqiG8TeHLMuK6FvVQ56JS', '2026-05-15 09:02:00'),
(6, 'Esteves', '$2y$10$tdGnRzuudYKFz4N.7iKge.vYxmwvHbbIcWDLaTfK1rp1sgb09Pcc6', '2026-05-18 15:01:03'),
(7, 'lauladabaleia', '$2y$10$2Zwtx/cvHh.2SiXKajqRZu7yDzI203zSygEFxRMw1/.nS5mw2Zw2m', '2026-05-18 17:16:43'),
(8, 'Alicia', '$2y$10$HCiUoOAXzwoy2FeIMQdG1e.E6kZ7xgjK4N8NVxENGdTBJa2kwgfFm', '2026-05-18 17:34:26');

--
-- Índices para tabelas despejadas
--

--
-- Índices para tabela `rank_dificil`
--
ALTER TABLE `rank_dificil`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `idx_tempo` (`tempo`);

--
-- Índices para tabela `rank_facil`
--
ALTER TABLE `rank_facil`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `idx_tempo` (`tempo`);

--
-- Índices para tabela `rank_medio`
--
ALTER TABLE `rank_medio`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `idx_tempo` (`tempo`);

--
-- Índices para tabela `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`),
  ADD KEY `idx_username` (`username`);

--
-- AUTO_INCREMENT de tabelas despejadas
--

--
-- AUTO_INCREMENT de tabela `rank_dificil`
--
ALTER TABLE `rank_dificil`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de tabela `rank_facil`
--
ALTER TABLE `rank_facil`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT de tabela `rank_medio`
--
ALTER TABLE `rank_medio`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de tabela `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- Restrições para despejos de tabelas
--

--
-- Limitadores para a tabela `rank_dificil`
--
ALTER TABLE `rank_dificil`
  ADD CONSTRAINT `rank_dificil_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Limitadores para a tabela `rank_facil`
--
ALTER TABLE `rank_facil`
  ADD CONSTRAINT `rank_facil_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Limitadores para a tabela `rank_medio`
--
ALTER TABLE `rank_medio`
  ADD CONSTRAINT `rank_medio_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
