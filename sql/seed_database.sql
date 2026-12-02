-- Carnet de chantiers : données d'essai
-- Lancer après create_database.sql.
-- Le compte de l'électricien n'est pas ici : on le crée via l'API
-- pour que son mot de passe soit chiffré.

USE carnet_chantiers;

INSERT INTO client (nom, telephone, email, adresse) VALUES
('Marie Dupont', '0601020304', 'marie.dupont@example.com', '12 rue des Lilas, Lyon'),
('Paul Martin',  '0605060708', 'paul.martin@example.com',  '3 avenue de la Gare, Grenoble'),
('Sophie Bernard', '0609101112', 'sophie.bernard@example.com', '8 chemin des Vignes, Annecy');

INSERT INTO chantier (client_id, titre, description, statut, date_debut) VALUES
(1, 'Refonte du tableau électrique', 'Remplacement du tableau avec différentiels 30 mA', 'en_cours', '2026-11-15'),
(2, 'Installation de prises extérieures', 'Deux prises étanches sur la terrasse', 'a_planifier', NULL),
(3, 'Mise aux normes cuisine', 'Circuits dédiés four et plaques', 'termine', '2026-10-02');

INSERT INTO materiel (chantier_id, designation, quantite, prix_unitaire) VALUES
(1, 'Interrupteur différentiel 30 mA', 3, 45.90),
(1, 'Disjoncteur 16 A', 8, 6.50),
(2, 'Prise étanche IP55', 2, 12.80),
(3, 'Câble 2,5 mm² (mètre)', 40, 1.20);