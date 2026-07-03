-- ==========================================
-- WEDDING PASS - DATABASE
-- ==========================================

DROP DATABASE IF EXISTS wedding_passs;

CREATE DATABASE wedding_passs;
USE wedding_passs;

-- ==========================================
-- TABELA DE USUÁRIOS
-- ==========================================

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    cpf VARCHAR(14) NOT NULL UNIQUE,
    mail VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'cerimonialist') DEFAULT 'cerimonialist'
);

-- ==========================================
-- TABELA DE MESAS
-- ==========================================

CREATE TABLE tables (
    id INT AUTO_INCREMENT PRIMARY KEY,
    capacity TINYINT NOT NULL DEFAULT 10
);

-- ==========================================
-- TABELA DE CONVIDADOS
-- ==========================================

CREATE TABLE guests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    mail VARCHAR(255) NOT NULL UNIQUE,
    table_number INT NOT NULL,
    check_ed BOOLEAN DEFAULT FALSE,

    CONSTRAINT fk_guest_table
        FOREIGN KEY (table_number)
        REFERENCES tables(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);