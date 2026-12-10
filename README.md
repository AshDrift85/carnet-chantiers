# Carnet de chantiers

Application web pour un électricien indépendant : elle permet de suivre ses clients, ses chantiers (matériel et notes) et de laisser un client choisir lui-même un créneau de rendez-vous grâce à un lien personnel.

Projet réalisé pour le titre professionnel **Développeur Web et Web Mobile (DWWM)**.

## Fonctionnalités

- Connexion de l'électricien (mot de passe chiffré, jeton JWT valable 2 h)
- Clients : liste et ajout
- Chantiers : liste, ajout, détail, modification, suppression
- Matériel d'un chantier : liste et ajout (MySQL)
- Notes d'un chantier : liste et ajout (MongoDB)
- Rendez-vous : création d'un lien à usage unique (valable 7 jours), choix d'un créneau par le client, liste et annulation par l'électricien

## Technologies

| Partie | Outils |
|---|---|
| Front-end | HTML, Bootstrap 5, JavaScript |
| Back-end | Node.js, Express |
| Base relationnelle | MySQL (tables clients, chantiers, matériel, rendez-vous, liens) |
| Base NoSQL | MongoDB avec Mongoose (notes) |
| Sécurité | bcrypt, JWT, requêtes préparées, validation côté serveur |

## Prérequis

- Node.js
- MySQL (par exemple via MAMP, port 8889)
- MongoDB en local (port 27017)

## Installation

1. Récupérer le projet

```
git clone https://github.com/AshDrift85/carnet-chantiers.git
cd carnet-chantiers/api
npm install
```

2. Créer la base MySQL : importer `sql/create_database.sql`, puis `sql/seed_database.sql` (données d'essai), par exemple avec phpMyAdmin.

3. Créer un fichier `api/.env` :

```
PORT=3000
DB_HOST=localhost
DB_PORT=8889
DB_USER=root
DB_PASSWORD=root
DB_NAME=carnet_chantiers
JWT_SECRET=une_longue_phrase_secrete
MONGO_URI=mongodb://localhost:27017/carnet_chantiers
```

4. Créer le compte de l'électricien (le mot de passe est chiffré avant d'être enregistré) :

```
node scripts/creerUtilisateurs.js electricien@example.com MonMotDePasse123
```

5. Démarrer le serveur :

```
node app.js
```

6. Ouvrir http://localhost:3000 et se connecter.

## Structure du projet

```
api/         serveur Express
  routes/        les adresses de l'API
  controllers/   vérifications et réponses
  services/      requêtes SQL et MongoDB
  middlewares/   contrôle du jeton
  models/        modèle Mongoose des notes
  scripts/       création du compte électricien
frontend/    pages HTML et JavaScript (servies par Express)
sql/         création de la base et données d'essai
```

## API

Toutes les routes demandent un jeton (`Authorization: Bearer <jeton>`), sauf la connexion et les routes publiques de rendez-vous.

| Méthode | Adresse | Rôle |
|---|---|---|
| POST | /api/connexion | Connexion, renvoie le jeton |
| GET, POST | /api/clients | Lister, ajouter un client |
| POST | /api/clients/:id/lien-rdv | Créer un lien de rendez-vous |
| GET, POST | /api/chantiers | Lister, ajouter un chantier |
| GET, PUT, DELETE | /api/chantiers/:id | Détail, modifier, supprimer |
| GET, POST | /api/chantiers/:id/materiel | Matériel du chantier |
| GET, POST | /api/chantiers/:id/notes | Notes du chantier |
| GET, DELETE | /api/rendez-vous | Lister, annuler (électricien) |
| GET, POST | /api/rdv/:code | Créneaux libres, choix d'un créneau (public, avec le code du lien) |

## Sécurité

- Mots de passe chiffrés avec bcrypt, jamais stockés en clair
- Jeton JWT à durée limitée (2 h)
- Requêtes SQL préparées (protection contre l'injection SQL)
- Données vérifiées côté serveur
- Affichage avec `textContent` (protection contre les failles XSS)
- Lien de rendez-vous : code aléatoire de 64 caractères, usage unique, expiration 7 jours
- Un créneau ne peut être pris qu'une fois (contrainte UNIQUE en base)
- Secrets dans le fichier `.env`, exclu de GitHub
- Messages d'erreur génériques envers l'utilisateur
