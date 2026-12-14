-- MySQL Schema for InternTrack (Module 9 Reference)

CREATE DATABASE IF NOT EXISTS interntrack;
USE interntrack;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE applications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  company VARCHAR(120) NOT NULL,
  role VARCHAR(120) NOT NULL,
  status ENUM('Applied', 'Interview', 'Offer', 'Rejected') DEFAULT 'Applied',
  applied_date DATE,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Sample JOIN query to view user applications
SELECT u.name, a.company, a.role, a.status, a.applied_date
FROM applications a
INNER JOIN users u ON a.user_id = u.id
ORDER BY a.created_at DESC;
