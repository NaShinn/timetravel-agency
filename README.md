# TimeTravel Agency — Webapp Interactive

Webapp moderne et immersive pour une agence de voyage temporel fictive de luxe.
Trois destinations : **le Crétacé (-65M)**, **Florence 1504** et **Paris 1889**.

> Projet pédagogique — Mastère Digital & IA · Groupe Ynov Campus
> **Auteur :** Nacim Simoussa

---

## 🛠️ Stack technique

- **React 18** (composants fonctionnels + hooks)
- **Vite 5** (build & dev server)
- **CSS-in-JS** (styles injectés, aucune dépendance UI externe)
- **SVG génératif** pour les visuels des destinations (aucune image lourde à héberger)
- Polices : Cormorant Garamond (display) + Inter (corps) via Google Fonts

> Choix assumé : **zéro dépendance externe** hors React. L'app est légère (~56 kB gzip),
> rapide à charger et sans clé API — donc 100 % fonctionnelle en production sans configuration.

## ✨ Features implémentées

| Phase | Feature | Statut |
|-------|---------|--------|
| 1 | Page d'accueil + hero animé (parallax, ciel étoilé) | ✅ |
| 1 | Présentation de l'agence + statistiques | ✅ |
| 1 | Navigation responsive mobile-first | ✅ |
| 2 | Galerie des 3 destinations sur une **timeline verticale** | ✅ |
| 2 | Visuels SVG génératifs par époque | ✅ |
| 2 | Fiches détaillées (modal) par destination | ✅ |
| 2.3 (optionnel) | **Animations au scroll** (reveal), micro-interactions, parallax | ✅ |
| 3 | **Chatbot IA conversationnel** « Chronos » (widget flottant) | ✅ |
| 3.2 (optionnel) | **Quiz de recommandation** personnalisée (4 questions) | ✅ |
| (bonus) | **Formulaire de réservation** avec validation | ✅ |

## 🤖 IA & outils utilisés (transparence)

- **Génération de code & design :** Claude (Anthropic)
- **Chatbot « Chronos » :** moteur de réponses **scripté** (règles par mots-clés).
  Choix délibéré : pas de clé API → aucune dépendance réseau, aucun coût, fonctionne hors-ligne.
  Le bot couvre : tarifs, durées, sécurité, descriptions des 3 époques, conseils, réservation.
- **Visuels :** SVG générés (pas d'images externes à héberger).

> Pour brancher une vraie API (Mistral / Groq / OpenRouter), il suffit de remplacer la fonction
> `botReply()` dans `src/App.jsx` par un appel `fetch` vers l'API choisie.

## 🚀 Installation & lancement local

```bash
npm install      # installe React + Vite
npm run dev      # serveur de développement → http://localhost:5173
npm run build    # build de production dans /dist
npm run preview  # prévisualise le build
```

## 🌐 Déploiement (Vercel / Netlify)

**Option Vercel (recommandée) :**
1. Pousser le repo sur GitHub
2. Importer le repo sur [vercel.com](https://vercel.com)
3. Framework détecté automatiquement : **Vite** → Deploy

**Option Netlify (drag & drop) :**
1. `npm run build`
2. Glisser le dossier `dist/` sur [app.netlify.com/drop](https://app.netlify.com/drop)

Build command : `npm run build` · Output directory : `dist`

## 📄 Licence

Projet pédagogique — Mastère Digital & IA · Ynov Campus. Usage éducatif.

## 🙏 Crédits

- React & Vite (open source)
- Google Fonts : Cormorant Garamond, Inter
- Destinations et univers narratif : fiction originale (brief TimeTravel Agency)
