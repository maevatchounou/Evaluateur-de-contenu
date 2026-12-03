# Application d'Évaluation de Contenu (Content Rating App)

Ce projet est une application frontend développée avec **React** dans le cadre d'un laboratoire Coursera (IBM Skills Network). Elle permet aux utilisateurs d'évaluer un contenu (comme un livre ou un article) en cliquant sur les boutons "J'aime" ou "Je n'aime pas".

## Aperçu de l'application

 ![Aperçu de l'application](./apercu.png)


## Fonctionnalités

*   **Composant `ContentRating`** : Un composant React réutilisable pour l'évaluation.
*   **État initial** : Les compteurs "Like" et "Dislike" sont initialisés à zéro au premier rendu.
*   **Interaction** : 
    *   Cliquer sur "J'aime" incrémente le compteur de likes.
    *   Cliquer sur "Je n'aime pas" incrémente le compteur de dislikes.
*   **Mise à jour dynamique** : L'interface utilisateur se met à jour en temps réel grâce à la gestion d'état de React (`useState`).

## Technologies utilisées

*   **React** (Bibliothèque JavaScript pour l'interface utilisateur)
*   **Vite** (Outil de build et serveur de développement rapide)
*   **CSS** (Pour le style des boutons et de la mise en page)
*   **JavaScript (ES6+)**

## Installation et Lancement

Pour exécuter ce projet localement, suivez ces étapes :

1.  **Cloner le dépôt** (ou télécharger les fichiers) :
    ```bash
    git clone https://github.com/maevatchounou/Evaluateur-de-contenu.git
    cd Evaluateur-de-contenu

2.  **Installer les dépendances** :
    ```bash
    npm install

3.  **Lancer le serveur de développement** :
    ```bash
    npm run dev

4.  **Ouvrir l'application** :
    Ouvrez votre navigateur et accéder à l'adresse indiquée dans le terminal (généralement `http://localhost:5173`).
