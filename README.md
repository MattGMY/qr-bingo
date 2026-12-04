<div align="center">
  <h1>QR Bingo 🎱</h1>

  <p>
    Jeu de Bingo multijoueur dans le navigateur : les joueurs scannent un QR code pour obtenir leur grille 3×3, pendant que l'écran principal tire les numéros en direct et déclenche les confettis dès qu'un joueur valide son Bingo via Firebase Firestore.
  </p>

  <p>
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white" alt="HTML5" height="18" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css&logoColor=white" alt="CSS3" height="18" />
    <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black" alt="JavaScript" height="18" />
    <img src="https://img.shields.io/badge/Firebase-DD2C00?style=flat&logo=firebase&logoColor=white" alt="Firebase" height="18" />
  </p>
</div>

---

## Fonctionnalités

- **Écran principal (`index.html`)** : affiche un QR code vers la page joueur, tire aléatoirement les numéros de `1` à `35` toutes les 3 secondes sans doublon, et déclenche une animation de confettis (`canvas-confetti`) dès qu'un gagnant signale un Bingo.
- **Page joueur (`magrille.html`)** : génère une grille 3×3 unique de numéros entre `1` et `35` (sans doublon), permet de cocher/décocher les cases et débloque le bouton **BINGO!** une fois toute la grille complétée.
- **Synchronisation temps réel** : communication entre la page joueur et l'écran principal via **Firebase Firestore** (`popupEvents/popupState`).

---

## Structure du projet

```text
qr-bingo/
├── index.html                 # Écran principal (QR code + tirage en direct)
├── index.js                   # Logique du tirage, QR code, confettis et écoute Firestore
├── style.css                  # Styles de l'écran principal
├── magrille.html              # Page joueur (grille 3×3)
├── magrille.js                # Génération de grille unique et envoi du signal Bingo
├── magrille.css               # Styles de la grille joueur
├── firebase-config.example.js # Modèle de configuration Firebase
└── img/                       # Visuels
```

---

## Installation et lancement

1. **Cloner le dépôt :**
   ```bash
   git clone https://github.com/MattGMY/qr-bingo.git
   cd qr-bingo
   ```

2. **Configurer Firebase :**
   - Copier `firebase-config.example.js` en `firebase-config.js` et renseigner les identifiants de votre projet Firebase (avec **Firestore** activé).

3. **Lancer un serveur local :**
   ```bash
   python -m http.server 8000
   ```
   Puis ouvrir `http://localhost:8000` (écran principal) et scanner le QR code ou ouvrir `http://localhost:8000/magrille.html` (page joueur).
