# ServerGuard

Dashboard cyber de supervision d'infrastructure, construit avec **Vite + HTML + CSS + JavaScript vanilla**.

## Fonctionnalités actuelles

- Dashboard responsive style SOC / cyber
- Vue synthétique CPU, mémoire, disque et uptime
- Santé du cluster k3s (données de démonstration)
- Événements de sécurité fictifs
- Pages Infrastructure, Kubernetes, Security, Network et Activity Logs
- Export d'un rapport texte
- Navigation côté client

> **Important :** cette première version est un frontend de démonstration. Les métriques, états Kubernetes, services et alertes affichés sont simulés. Aucune connexion réelle à Kubernetes ou Wazuh n'est encore configurée.

## Prérequis

- Node.js 20.19+ ou 22.12+
- npm
- Git

## Démarrer en développement

```bash
npm install
npm run dev
```

Vite affiche l'adresse locale. Pour accéder depuis le réseau, le serveur de développement écoute sur `0.0.0.0`.

## Construire pour la production

```bash
npm run build
```

Les fichiers statiques prêts à être servis sont générés dans `dist/`.

## Prévisualiser la production

```bash
npm run preview
```

## Prochaine étape

Créer un backend/API sécurisé pour récupérer les données réelles de :
- Kubernetes via un compte de service à privilèges minimaux
- Wazuh via son API, en conservant les secrets côté serveur
- métriques Linux via un collecteur dédié

Ne jamais exposer un kubeconfig administrateur, un token Kubernetes ou les identifiants Wazuh dans le navigateur.
