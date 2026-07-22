-- ITAMS database schema
-- This database stores user accounts for the IT Asset Management System login system.

CREATE DATABASE IF NOT EXISTS itams
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE itams;

-- Users table for login authentication.
-- email is UNIQUE so each account can be identified by one email address only.
-- password_hash stores a bcrypt hash, never a plain-text password.
-- role uses ENUM because the current application supports exactly three roles.
CREATE TABLE IF NOT EXISTS users (
    id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin', 'asset_manager', 'employee') NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);
