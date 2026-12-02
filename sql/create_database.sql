-- Carnet de chantiers : création de la base MySQL
-- Lancer ce script une seule fois.

DROP DATABASE IF EXISTS carnet_chantiers;
CREATE DATABASE carnet_chantiers CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE carnet_chantiers;

-- L'électricien (seul utilisateur avec un compte)
CREATE TABLE utilisateur (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  mot_de_passe VARCHAR(255) NOT NULL        -- mot de passe chiffré (jamais en clair)
) ENGINE=InnoDB;

-- Les clients
CREATE TABLE client (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  telephone VARCHAR(20),
  email VARCHAR(255) NOT NULL,
  adresse VARCHAR(255)
) ENGINE=InnoDB;

-- Les chantiers : un chantier appartient à un seul client
CREATE TABLE chantier (
  id INT AUTO_INCREMENT PRIMARY KEY,
  client_id INT NOT NULL,
  titre VARCHAR(150) NOT NULL,
  description TEXT,
  statut ENUM('a_planifier', 'en_cours', 'termine') NOT NULL DEFAULT 'a_planifier',
  date_debut DATE,
  FOREIGN KEY (client_id) REFERENCES client(id)
) ENGINE=InnoDB;

-- Le matériel : un matériel appartient à un seul chantier
CREATE TABLE materiel (
  id INT AUTO_INCREMENT PRIMARY KEY,
  chantier_id INT NOT NULL,
  designation VARCHAR(150) NOT NULL,
  quantite INT NOT NULL,
  prix_unitaire DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (chantier_id) REFERENCES chantier(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Les liens de rendez-vous envoyés par email : un lien appartient à un seul client
CREATE TABLE lien_rdv (
  id INT AUTO_INCREMENT PRIMARY KEY,
  client_id INT NOT NULL,
  code VARCHAR(64) NOT NULL UNIQUE,         -- code aléatoire contenu dans le lien
  expiration DATETIME NOT NULL,             -- date limite du lien
  utilise BOOLEAN NOT NULL DEFAULT FALSE,   -- usage unique
  FOREIGN KEY (client_id) REFERENCES client(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Les rendez-vous : un rendez-vous appartient à un seul client
CREATE TABLE rendez_vous (
  id INT AUTO_INCREMENT PRIMARY KEY,
  client_id INT NOT NULL,
  date_rdv DATE NOT NULL,
  heure_rdv TIME NOT NULL,
  statut ENUM('confirme', 'annule') NOT NULL DEFAULT 'confirme',
  UNIQUE (date_rdv, heure_rdv),             -- un créneau ne peut être pris qu'une fois
  FOREIGN KEY (client_id) REFERENCES client(id) ON DELETE CASCADE
) ENGINE=InnoDB;

