-- Cria o banco
CREATE DATABASE IF NOT EXISTS exame
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_general_ci;

USE exame;

-- Tabela de usuários
CREATE TABLE IF NOT EXISTS Users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL,
  createdAt DATETIME NOT NULL,
  updatedAt DATETIME NOT NULL
);

-- Tabela de ordens de serviço
CREATE TABLE IF NOT EXISTS ServiceOrders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  description VARCHAR(255),
  status VARCHAR(50) NOT NULL DEFAULT 'CRIADA',
  createdAt DATETIME NOT NULL,
  updatedAt DATETIME NOT NULL
);

INSERT INTO Users (name, email, password, role, createdAt, updatedAt)
VALUES (
  'Admin',
  'admin@email.com',
  '$2b$10$QpBdixWAE4LvLsVU.9kA.OBWZmtTyYrpr.kz0PQtT6cT5hIP5z2gS',
  'ADMIN',
  NOW(),
  NOW()
);

DELETE FROM Users WHERE email = 'admin@email.com';

