<div align="center">

# &locution

**Entraîne ta pensée. Trouve tes mots. Parle avec impact.**

### 👉 [**OUVRIR L'APPLICATION**](https://nassersalimou.github.io/elocution/) 👈

**https://nassersalimou.github.io/elocution/**

Gratuit · rien à installer pour le mode manuel · fonctionne dans Chrome ou Edge, sur ordinateur

</div>

---

## C'est quoi ?

&locution est une application d'entraînement à l'**expression orale**, en français.
On y travaille, par petits exercices chronométrés :

- la **rapidité de réflexion** sous pression (débat, entretien, imprévu) ;
- la **structure** des idées ;
- le **vocabulaire** actif ;
- la **diction** et le débit ;
- la **conscience de sa propre voix**.

Tu parles dans ton micro, tu t'écoutes, tu progresses : XP, niveaux, séries quotidiennes et badges.

## 🤖 Deux façons de l'utiliser

| | **Mode manuel** | **Mode Assistant IA** |
|---|---|---|
| Accès | ✅ Libre, rien à installer | 🔑 Avec **ta clé Gemini gratuite** |
| Jeux, chronos, enregistrement de la voix | ✅ | ✅ |
| Retours | Auto-évaluation guidée | Bilan personnalisé de ta réponse (arguments, clarté, exemples) |
| Adversaire de débat | Arguments préparés | Un adversaire IA qui **répond à ce que tu viens de dire** |
| Transcription de ce que tu dis | — | ✅ (y compris les « euh ») |

## Activer l'IA

L'IA tourne dans un petit programme, lancé sur ton ordinateur, avec ta propre clé.

### 1. Crée ta clé Gemini (gratuite)

1. Va sur **https://aistudio.google.com/apikey** et connecte-toi avec un compte Google.
2. Clique sur **Créer une clé API** et copie-la.

L'offre gratuite ne demande pas de carte bancaire, mais elle limite le nombre de demandes par jour. **Ta clé est comme un mot de passe** : ne la publie jamais et ne la partage pas. Le fichier `.env` qui la contient n'est jamais envoyé sur GitHub.

### 2. Lance le serveur IA

Il faut [Python 3.11 ou plus](https://www.python.org/downloads/) (sous Windows, coche « Add Python to PATH ») et **ffmpeg**, qui sert à lire ton enregistrement :

- Windows : `winget install Gyan.FFmpeg`
- Mac : `brew install ffmpeg`
- Linux : `sudo apt install ffmpeg`

Télécharge le projet avec le bouton vert **Code → Download ZIP** et décompresse-le. Ensuite :

- **Windows** : double-clique sur `local-ai/start_server.bat`. La première fois, le Bloc-notes s'ouvre : colle ta clé après `GEMINI_API_KEY=`, enregistre, puis relance.
- **Mac ou Linux** : lance `sh local-ai/start_server.sh`, mets ta clé dans `local-ai/.env`, puis relance la commande.

### 3. Joue

Laisse la fenêtre du serveur ouverte, ouvre [l'application](https://nassersalimou.github.io/elocution/) et choisis **Assistant IA** dans un jeu. Si le navigateur demande l'autorisation d'accéder à ton réseau local, accepte : c'est ainsi que le site parle à ton serveur.

### Le mettre sur un serveur (facultatif)

```bash
docker build -t elocution-ia local-ai
docker run -p 8080:8080 --env-file local-ai/.env elocution-ia
```

Le serveur doit être accessible en **https**. Indique ensuite son adresse dans **Réglages → Serveur IA**.

> **Avant d'ouvrir ton serveur à d'autres personnes**
> - Choisis un `ACCESS_CODE`, à saisir aussi dans Réglages : sans lui, n'importe qui peut utiliser ta clé.
> - Les [conditions de Google](https://ai.google.dev/gemini-api/terms) demandent l'offre **payante** de Gemini pour proposer une application à des utilisateurs situés dans l'Espace économique européen, en Suisse ou au Royaume-Uni. L'offre gratuite convient à un usage personnel ou à des tests.

### En cas de problème

| Message | Que faire |
|---|---|
| « Clé Gemini absente » | Vérifie que le fichier s'appelle bien `.env` (pas `.env.txt`), que la clé est collée juste après `GEMINI_API_KEY=`, puis relance. |
| « Quota gratuit atteint » | Attends le lendemain, ou active la facturation sur ta clé. |
| « Gemini est saturé » | C'est passager : réessaie dans une minute. |
| « Serveur IA injoignable » | Vérifie que la fenêtre du serveur est ouverte et que l'adresse est `http://127.0.0.1:8765` dans Réglages. |
| « Audio illisible » | Installe ffmpeg, puis relance le serveur. |

**Voix HD (facultatif)** : l'application lit les textes avec la voix du navigateur. Pour la voix HD de Google, ajoute une clé Google Cloud Text-to-Speech dans `GOOGLE_TTS_KEY`.

---

## 📸 Aperçu

### Accueil
Ton tableau de bord : niveau, XP, série de jours, et accès direct aux entraînements.

![Accueil](docs/captures/accueil.png)

### Les entraînements
Sept jeux, plus une **session rapide de 5 minutes** qui en enchaîne quatre.

![Entraînement](docs/captures/entrainement.png)

### Réflexe Débat
Un sujet, un temps de réflexion, puis tu réponds à l'oral. Les chronos raccourcissent à chaque manche.
Dix thèmes (débat, entretien d'embauche, pitch, culture générale…), quatre niveaux de difficulté et plus de 450 sujets.
En mode IA, un adversaire te répond à l'oral et tu dois lui répliquer.

![Réflexe Débat](docs/captures/debat.png)

### Duel contradictoire
Tu choisis un sujet et ton camp, puis tu défends ta position face à un contradicteur qui attaque **tes** arguments.

![Duel contradictoire](docs/captures/duel.png)

### Explique à deux publics
Le même concept à expliquer à deux personnes très différentes : un enfant puis un expert, par exemple.

![Explique à deux publics](docs/captures/explique.png)

### Répète la phrase
Diction et rapidité : écoute une phrase, répète-la sans erreur avant la fin du temps. Dix niveaux, de plus en plus rapides.

![Répète la phrase](docs/captures/repete.png)

### Miroir Vocal
Une mission (« explique en 45 secondes comment tu gères le stress »), tu t'enregistres, tu t'écoutes, tu refais une prise et tu compares.

![Miroir Vocal](docs/captures/miroir.png)

### Sprint Vocabulaire
60 secondes de synonymes, contraires, champs lexicaux et reformulations.

![Sprint Vocabulaire](docs/captures/vocabulaire.png)

### Construis ta pensée
Des idées en vrac à transformer en réponse structurée.

![Construis ta pensée](docs/captures/clarte.png)

### Progression
Statistiques par compétence, temps d'entraînement et badges à débloquer.

![Progression](docs/captures/progression.png)

### Réglages
Choix de la voix (femme ou homme, vitesse) et **adresse du serveur IA**.

![Réglages](docs/captures/reglages.png)

---

## 🔒 Vie privée

- Ta progression est enregistrée **uniquement dans ton navigateur** : pas de compte, pas d'inscription.
- En mode manuel, tes enregistrements restent sur ton ordinateur.
- En mode IA, ce que tu dis est envoyé à ton serveur IA, puis à Gemini avec ta clé, pour produire ton bilan.

## 💡 Conseils

- Autorise le **micro** quand le navigateur le demande.
- Utilise **Chrome ou Edge** sur ordinateur, avec un casque si possible.
- Chaque bouton 🔊 **Écouter** lit le texte à voix haute (pratique pour les personnes malvoyantes).

---

## 🛠️ Pour les développeurs

Site : React 19 + Vite. Serveur IA : Python (FastAPI), API Gemini, Whisper en local pour l'analyse du débit. Hébergement du site : GitHub Pages.

```bash
npm install
npm run dev        # site sur http://localhost:5173
npm test           # tests unitaires
```

Le serveur IA (`local-ai/`) tourne en local sur le port 8765 si aucune adresse `VITE_AI_URL` n'est définie. Il lui faut une clé Gemini (fichier `local-ai/.env`, non publié).
