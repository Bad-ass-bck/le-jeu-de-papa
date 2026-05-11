# 🎮 Le Jeu Vidéo de Papa — Édition Anniversaire

> Un cadeau d'anniversaire interactif fait avec amour 💜

Papa est le héros de ce mini jeu d'esquive ! Il doit survivre aux galères du quotidien et collecter ses objets préférés.

## 🕹️ Comment jouer

| Action | Mobile | Clavier |
|---|---|---|
| Aller à gauche | Taper côté gauche | ← Flèche gauche |
| Aller à droite | Taper côté droit | → Flèche droite |

### ✅ À attraper (bonus)
- ☕ **Café** — +10 pts
- 💵 **Argent** — +20 pts  
- 📺 **Télécommande** — +15 pts

### ❌ À éviter (malus)
- 🧾 **Factures** — perd une vie
- 😤 **Stress** — perd une vie
- 📱 **Appels inconnus** — perd une vie

## 🚀 Lancer en local

```bash
npm install
npm run dev
```

## 🌐 Déployer sur GitHub Pages

1. Crée un repo GitHub nommé `aniv-papa`
2. Mets à jour `homepage` dans `package.json` avec ton username GitHub
3. Mets à jour `base` dans `vite.config.js` si ton repo a un autre nom
4. Puis :

```bash
git remote add origin https://github.com/TON-USERNAME/aniv-papa.git
git push -u origin master
npm run deploy
```

## 🛠️ Stack technique

- **React 19** + **Vite 8**
- **Phaser 4** (moteur de jeu WebGL)
- **CSS** vanilla avec design glassmorphism

---

*Fait avec ❤️ pour Papa*
