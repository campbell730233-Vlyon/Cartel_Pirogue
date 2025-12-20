

# Cartel Pirogue – Guide muséal IA

Site interactive:
https://campbell730233-vlyon.github.io/Cartel_Pirogue/

## 📖 Présentation

**Cartel Pirogue** est un dispositif numérique interactif fondé sur l’intelligence artificielle, conçu comme **cartel augmenté** pour le **Musée du quai Branly – Jacques Chirac**.
Le projet est dédié au **modèle de pirogue des Yami (Tao)** (*peikavangan*), originaire de Taïwan.

Contrairement aux cartels traditionnels statiques, Cartel Pirogue propose un **agent conversationnel** jouant le rôle de **guide virtuel de musée**. Les visiteurs peuvent poser des questions librement en **français** ou en **chinois traditionnel**, et recevoir des réponses précises, contextualisées et respectueuses des savoirs culturels liés à la pirogue, à sa fabrication et aux traditions maritimes des Yami.

## ✨ Fonctionnalités

* **Interface de discussion interactive** : UI épurée inspirée de la mer, signifie la vie du peuple Yami ne quite jamais la mer. Intégrée directement à la page de l’exposition.
* **Réponses générées par IA** : Exploitation du modèle **GPT-4o-mini** pour fournir des explications dynamiques fondées sur des données ethnographiques sélectionnées.
* **Support multilingue** : Détection automatique de la langue et réponse en français ou en chinois traditionnel (繁體中文）.
* **Suggestions de questions** : *Suggestion chips* facilitant l’exploration (origine, usages, matériaux).
* **Architecture sécurisée** : Les clés API sont protégées via un proxy serverless, garantissant la sécurité même en déploiement public.

## 🛠️ Pile technologique

* **Frontend** : HTML5, CSS3 (Glassmorphism), JavaScript Vanilla (modules ES6).
* **Backend / Sécurité** : **Cloudflare Workers** (proxy serverless) pour la gestion sécurisée des requêtes vers l’API OpenAI.
* **Modèle IA** : OpenAI **GPT-4o-mini**.
* **Hébergement** : GitHub Pages.

## 🚀 Fonctionnement

1. **Frontend** : Le site statique est hébergé sur GitHub Pages. Lorsqu’un utilisateur pose une question, le script `main.js` transmet la requête au backend sécurisé.
2. **Proxy backend** : Un Cloudflare Worker intercepte la requête, y ajoute la clé privée `OPENAI_API_KEY`, puis la relaie vers l’API OpenAI.
3. **Réponse** : Le modèle génère une réponse à partir d’un *system prompt* intégrant les informations de l’objet muséal ; la réponse est ensuite renvoyée au client.

## 📂 Structure du projet

```
Cartel_Pirogue/
├── index.html      # Point d’entrée principal
├── style.css       # Styles (animations, fond océan, interface de chat)
├── main.js         # Logique frontend & communication API
├── images/         # Ressources visuelles (pirogue, icônes)
└── README.md       # Documentation du projet
```

## 🔒 Note de sécurité

Ce projet adopte une architecture **Backend-for-Frontend (BFF)**.
La clé API OpenAI n’est **jamais exposée côté client**. Toutes les requêtes transitent par un **Cloudflare Worker sécurisé**, garantissant la protection des identifiants et la conformité aux bonnes pratiques de déploiement public.

---



