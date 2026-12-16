-- Table des utilisateurs de l'application
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY ,
  username VARCHAR(50) NOT NULL UNIQUE ,
  email VARCHAR(255) NOT NULL UNIQUE ,
  password_hash VARCHAR(255) NOT NULL ,
  role ENUM('admin', 'operator', 'read_only') NOT NULL DEFAULT 'read_only',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  last_login_at DATETIME DEFAULT NULL ,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);