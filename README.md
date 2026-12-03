# 🚗 Ourja Tours - Rent-a-Car Management System (RCMS)

Une plateforme web complète et moderne conçue pour digitaliser, automatiser et centraliser la gestion d'une agence de location de voitures au Maroc.

Le projet sépare une interface publique (vitrine et réservation client) d'un back-office robuste pour l'administrateur, en s'appuyant sur une architecture API REST.

## 📋 Fonctionnalités Principales

### 🌐 Site Public

- **Catalogue** : Affichage dynamique de la flotte disponible avec filtres par catégorie.
- **Fiche Véhicule** : Détails techniques, tarifs et photos.
- **Réservation** : Formulaire de réservation connecté, calcul automatique du prix en fonction des dates.

### 👤 Espace Client

- **Tableau de bord** : Suivi de la réservation en cours et de l'historique récent.
- **Mes Réservations** : Liste complète avec statuts (À venir, En cours, Terminé, Annulé).
- **Téléchargement de Contrat** : Le client peut télécharger le PDF de son contrat de location.
- **Profil** : Modification des informations personnelles (Nom, Email, Téléphone).

### 🛡️ Back-Office Administrateur

- **Dashboard** : Vue d'ensemble en temps réel (KPIs financiers, véhicules disponibles/loués, départs et retours du jour). Système d'alertes intelligent (factures impayées, maintenance préventive).
- **Gestion de la Flotte (CRUD)** : Ajout, modification et archivage des véhicules. Gestion du kilométrage et des statuts (Disponible, Loué, Maintenance).
- **Gestion des Réservations** : Confirmation, annulation et suivi du cycle de vie.
- **Contrats & Départs/Retours** : Validation du départ (relevé kilométrique, niveau d'essence) et du retour. Génération de PDF pour les contrats.
- **Maintenance** :
  - _Curative_ : Création d'ordres de travail (Work Orders) qui immobilisent le véhicule.
  - _Préventive_ : Configuration de règles (ex: "Vidange tous les 10 000 km") avec alertes automatiques basées sur le kilométrage réel.
- **Finance** : Génération de factures PDF, enregistrement des paiements (Espèces, Carte, Virement), suivi des dépenses (Carburant, Salaires) et calcul du bénéfice net.
- **Paramètres** : Configuration des informations de l'agence (qui se répercutent sur les PDF), des frais de service et de la TVA.

## 🛠️ Stack Technologique

- **Frontend** : Next.js (App Router), TypeScript, Tailwind CSS, Lucide React.
- **Backend** : Laravel 11, PHP 8.3.
- **Base de données** : PostgreSQL 16.
- **Cache & Queue** : Redis 7.
- **Génération PDF** : `barryvdh/laravel-dompdf`.
- **Conteneurisation** : Docker & Docker Compose.

## 🚀 Installation Locale (Docker)

### Prérequis

- Docker et Docker Compose installés.
- Git.

### Étapes d'installation

1. Cloner le projet :

```bash
git clone https://github.com/salimisoukaina/OurjaTours.git
cd ourja-tours
```

2. Configurer l'environnement :

```bash
cp .env.example .env
```

3. Lancer les conteneurs :

```bash
docker compose up -d --build
```

4. Installer les dépendances (Backend & Frontend) :

```bash
docker compose exec backend composer install
docker compose exec backend cp .env.example .env
docker compose exec backend php artisan key:generate
docker compose exec frontend npm install
```

5. Initialiser la Base de Données et les Données de Test :

```bash
docker compose exec backend php artisan migrate:fresh --seed
```

6. Accéder à l'application :

- Site Web : `http://localhost:8080`
- API : `http://localhost:8080/api`

## 🔐 Identifiants de Test (Générés par les Seeders)

- **Compte Administrateur** :
  - Email : `admin@ourjatours.com`
  - Mot de passe : `password123`
- **Compte Client** :
  - Email : `soukaina@gmail.com`
  - Mot de passe : `password123`

## 📂 Structure du Projet

```text
ourja-tours/
├── backend/            # API Laravel (Contrôleurs, Modèles, Migrations, Seeders, Vues PDF)
├── frontend/           # Next.js (Pages Admin, Espace Client, Site Public)
├── infrastructure/     # Configurations Nginx
├── docker-compose.yml  # Orchestration des conteneurs (Dev)
└── README.md           # Ce fichier
```

## 💡 Notes Techniques Importantes

- **Génération des PDF** : Les factures et contrats sont générés côté serveur via DomPDF (les vues se trouvent dans `backend/resources/views/pdf/`).
- **Sécurité des Contrats** : Un client ne peut télécharger que ses propres contrats. La vérification (`user_id === reservation.user_id`) est faite côté backend.
- **Cycle de vie d'une voiture** : Une voiture passe de `available` à `rented` lors de la confirmation d'une réservation, puis redevient `available` après validation du retour.
- **Uploads** : L'upload de documents d'identité (CIN, Permis) est prévu pour une V2.

---
