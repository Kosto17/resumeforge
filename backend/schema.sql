-- ResumeForge Database Schema
CREATE DATABASE IF NOT EXISTS resumeforge;
USE resumeforge;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS templates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description VARCHAR(255),
  preview_image VARCHAR(255),
  layout_key VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS resumes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  template_id INT DEFAULT NULL,
  title VARCHAR(150) NOT NULL DEFAULT 'Untitled Resume',
  content JSON NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (template_id) REFERENCES templates(id) ON DELETE SET NULL
);

INSERT INTO templates (name, description, preview_image, layout_key) VALUES
('Classic', 'Clean single-column layout, great for any industry', '/assets/templates/classic.png', 'classic'),
('Modern', 'Two-column layout with a sidebar for skills and contact info', '/assets/templates/modern.png', 'modern'),
('Minimal', 'Typography-focused, distraction-free design', '/assets/templates/minimal.png', 'minimal');
