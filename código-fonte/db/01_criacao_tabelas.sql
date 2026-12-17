-- =============================================================
-- PROJETO: Last Deal
-- SCRIPT DE CRIAÇÃO DO BANCO DE DADOS (MODELO ORIGINAL)
-- AMBIENTE: MySQL Workbench
-- =============================================================

CREATE DATABASE IF NOT EXISTS last_deal_db
DEFAULT CHARACTER SET utf8mb4
DEFAULT COLLATE utf8mb4_unicode_ci;

USE last_deal_db;

-- -------------------------------------------------------------
-- 1. TABELA: Sector
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS tb_sector (
    id CHAR(36) NOT NULL,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT pk_sector PRIMARY KEY (id)
) ENGINE=InnoDB;

-- -------------------------------------------------------------
-- 2. TABELA: Category
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS tb_category (
    id CHAR(36) NOT NULL,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT pk_category PRIMARY KEY (id)
) ENGINE=InnoDB;

-- -------------------------------------------------------------
-- 3. TABELA: Auth
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS tb_auth (
    id CHAR(36) NOT NULL,
    credential VARCHAR(150) NOT NULL UNIQUE,
    password_digest VARCHAR(255) NOT NULL,
    change_password_token VARCHAR(255),
    role VARCHAR(50) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT pk_auth PRIMARY KEY (id)
) ENGINE=InnoDB;

-- -------------------------------------------------------------
-- 4. TABELA: Profile
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS tb_profile (
    id CHAR(36) NOT NULL,
    auth_id CHAR(36) NOT NULL UNIQUE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT pk_profile PRIMARY KEY (id),
    CONSTRAINT fk_profile_auth FOREIGN KEY (auth_id) 
        REFERENCES tb_auth(id) 
        ON DELETE CASCADE 
        ON UPDATE CASCADE
) ENGINE=InnoDB;

-- -------------------------------------------------------------
-- 5. TABELA: Company
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS tb_company (
    id CHAR(36) NOT NULL,
    profile_id CHAR(36) NOT NULL UNIQUE,
    sector_id CHAR(36) NOT NULL,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    address_cep VARCHAR(9) NOT NULL,
    address_street VARCHAR(150) NOT NULL,
    address_neighbor VARCHAR(100) NOT NULL,
    address_number VARCHAR(20) NOT NULL,
    address_city VARCHAR(100) NOT NULL,
    address_uf CHAR(2) NOT NULL,
    address_complement VARCHAR(100),
    cnpj VARCHAR(18) NOT NULL UNIQUE,
    whatsapp VARCHAR(20),
    website VARCHAR(255),
    status VARCHAR(50) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT pk_company PRIMARY KEY (id),
    CONSTRAINT fk_company_profile FOREIGN KEY (profile_id) 
        REFERENCES tb_profile(id) 
        ON DELETE CASCADE 
        ON UPDATE CASCADE,
    CONSTRAINT fk_company_sector FOREIGN KEY (sector_id) 
        REFERENCES tb_sector(id) 
        ON DELETE RESTRICT 
        ON UPDATE CASCADE
) ENGINE=InnoDB;

-- -------------------------------------------------------------
-- 6. TABELA: Product
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS tb_product (
    id CHAR(36) NOT NULL,
    company_id CHAR(36) NOT NULL,
    category_id CHAR(36) NOT NULL,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    price_old DECIMAL(10, 2) NOT NULL,
    price_current DECIMAL(10, 2) NOT NULL,
    due_date DATE NOT NULL,
    status VARCHAR(50) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT pk_product PRIMARY KEY (id),
    CONSTRAINT fk_product_company FOREIGN KEY (company_id) 
        REFERENCES tb_company(id) 
        ON DELETE CASCADE 
        ON UPDATE CASCADE,
    CONSTRAINT fk_product_category FOREIGN KEY (category_id) 
        REFERENCES tb_category(id) 
        ON DELETE RESTRICT 
        ON UPDATE CASCADE
) ENGINE=InnoDB;

-- -------------------------------------------------------------
-- ÍNDICES DE OTIMIZAÇÃO
-- -------------------------------------------------------------
CREATE INDEX idx_company_cep ON tb_company(address_cep);
CREATE INDEX idx_product_status ON tb_product(status);