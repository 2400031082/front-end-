CREATE DATABASE IF NOT EXISTS conferencedb;
USE conferencedb;

CREATE TABLE IF NOT EXISTS submission (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    abstract_text TEXT,
    status VARCHAR(50) DEFAULT 'Pending',
    submitted_at VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS schedule_session (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    time VARCHAR(50),
    title VARCHAR(255) NOT NULL,
    speaker VARCHAR(150),
    type VARCHAR(50),
    track VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS registration (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    type VARCHAR(50),
    status VARCHAR(50) DEFAULT 'Pending'
);

CREATE TABLE IF NOT EXISTS app_user (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'PARTICIPANT'
);
