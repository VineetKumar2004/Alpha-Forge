CREATE DATABASE IF NOT EXISTS ai_dev_role;
USE ai_dev_role;

CREATE TABLE IF NOT EXISTS applications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name_email VARCHAR(500) NOT NULL,
  timezone VARCHAR(255) NOT NULL,
  social_media TEXT NOT NULL,
  years_experience VARCHAR(255) NOT NULL,
  work_experience TEXT NOT NULL,
  technical_projects TEXT NOT NULL,
  work_links TEXT NOT NULL,
  ai_native VARCHAR(10) NOT NULL,
  financial_markets TEXT NOT NULL,
  stand_out TEXT NOT NULL,
  why_work_with_us TEXT NOT NULL,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
