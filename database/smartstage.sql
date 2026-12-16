-- ============================================
-- Base de données : SmartStage
-- Projet : Gestion des offres de stage
-- ============================================

CREATE DATABASE IF NOT EXISTS smartstage
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE smartstage;

-- Table des offres de stage
CREATE TABLE IF NOT EXISTS stages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titre VARCHAR(150) NOT NULL,
    entreprise VARCHAR(100) NOT NULL,
    ville VARCHAR(100) NOT NULL,
    domaine VARCHAR(100) NOT NULL,
    duree VARCHAR(50) NOT NULL,
    description TEXT NOT NULL
);

-- Exemples de données
INSERT INTO stages (titre, entreprise, ville, domaine, duree, description)
VALUES
('Stage React', 'WebTech', 'Casablanca', 'Développement Web', '3 mois', 'Développement frontend avec React'),
('Stage Data Science', 'DataLab', 'Rabat', 'Intelligence Artificielle', '4 mois', 'Analyse et traitement des données');