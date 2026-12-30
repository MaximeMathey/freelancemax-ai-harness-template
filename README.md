# L'AI Harness du freelance

Ton cockpit de freelance : tes prospects, tes clients et tes prochaines actions au même endroit, tenus à jour par Claude pendant que tu bosses.

**En semaine, matin et soir, le cockpit se met à jour tout seul.** Claude lit tes notes Granola, tes mails et ton agenda. Il complète tes deals, crée tes tâches et, s'il y a une suite après un call, prépare le mail de récap dans Gmail. Un nouveau prospect ou un changement d'étape attend ton ok.

**Le matin, tu tapes `/daily`.** En moins de 20 lignes, tu as :

- ce qui a bougé depuis hier, et ce que Claude te propose de valider ;
- tes rendez-vous du jour, et un brief sur demande pour chaque prospect ;
- ce que tu as à faire aujourd'hui, sans les mails que tu as déjà envoyés ;
- les relances à faire : tu réponds « relance », le brouillon arrive dans Gmail, dans ton style.

Le vendredi, le daily fait aussi le bilan de ta semaine et prépare la suivante.

Ce modèle est tiré du système que j'utilise tous les jours pour mon activité de freelance GTM Engineer. Tout est en fichiers texte (Markdown) dans un repo GitHub : tu gardes tout, même si tu changes d'IA demain.

## Le cockpit

![Le cockpit, avec des noms inventés](.github/cockpit.png)

À l'installation, Claude te crée cette page : un artefact Claude, c'est-à-dire une page web privée sur ton compte Claude, avec tes vrais deals. Tu l'ouvres sur ton ordi ou ton téléphone, et elle se met à jour toute seule, en semaine, matin et soir.

- **Onglet « Next steps »** : les changements que Claude te propose de valider (tu réponds ok ou non), puis tes tâches et tes relances en Kanban, de « En retard » à « Plus tard ».
- **Onglet « Pipeline »** : tes deals en Kanban, de « Lead » à « Mission finie », avec le montant, la prochaine action et l'historique en un clic. En dessous, une estimation de ce que tu peux espérer signer, et ce qui est à surveiller : relances en retard, montants manquants, deals sans nouvelles.

Tu coches ce qui est fait, tu déplaces une carte pour changer sa date ou son étape (sur téléphone, par le menu de la tâche ou du deal), tu cliques sur « Copier pour Claude » et tu colles le message dans Claude. **Rien n'est enregistré avant ce collage** : c'est Claude qui met tes fichiers à jour, la page ne le fait pas seule. En attendant, tes changements restent sur la page, même si tu la recharges.

Derrière la page, il y a des fichiers texte, dans le dossier `cockpit/` : une fiche par deal, tes tâches, et le bilan de chaque semaine. Ce sont eux qui font foi, la page n'en est que le reflet.

## Ce que Claude sait faire

| | |
|---|---|
| **Réunions** | Tes notes Granola deviennent des mises à jour de deals, des tâches et un brouillon de récap. |
| **Agenda** | Ton programme relié à tes deals, et un brief sur demande avant un rendez-vous prospect. |
| **Mails** | Les réponses sur tes deals, la vérification de ce que tu as déjà envoyé, et des brouillons de relance ou de réponse dans Gmail. |
| **Ton style** | Claude analyse tes mails envoyés pour écrire comme toi. Quand tu corriges un brouillon, la règle est notée et appliquée au suivant. |

Claude n'envoie rien et ne touche pas à ton agenda sans ton accord explicite.

## Ce qu'il te faut

- **Un abonnement Claude Pro ou Max.** Tout se passe dans l'appli Claude, sur le web, sur ton ordi ou sur ton téléphone. Rien à installer sur ton ordi.
- **Un compte GitHub** (gratuit), connecté à Claude.
- **Gmail et Google Calendar**, connectés à Claude.
- **Granola** pour tes notes de réunion, connecté aussi. Le plan gratuit suffit pour commencer : Claude lit tes notes et résumés des 30 derniers jours. Le plan Business (14 $ par mois et par utilisateur, tarifs 2026) ajoute la transcription complète, tout l'historique et l'API. Pas encore sur Granola ? [Granola avec mon lien](https://go.granola.ai/maxime-mathey) (lien d'affiliation : si tu t'inscris par ce lien, Granola me rémunère). Sans Granola, ça marche aussi : tu racontes ton call à Claude.

## Installation

1. **Crée ta copie en privé.** Sur cette page GitHub, clique sur « Use this template », puis « Create a new repository ». Donne-lui un nom (par exemple `mon-cockpit`), vérifie que « Choose visibility » est sur **Private**, laisse le reste tel quel et clique sur « Create repository ». Ton pipeline et tes notes de réunion vont vivre dedans : jamais en public.
2. **Donne à Claude l'accès à ta copie.** Connecte ton compte GitHub [ici](https://claude.ai/connect-github), puis installe l'[appli GitHub de Claude](https://github.com/apps/claude) (elle s'ajoute à ton compte GitHub, rien à télécharger) : choisis « Only select repositories », sélectionne ta copie et valide. Déjà installée ? Clique sur « Configure » et ajoute ta copie à la liste. Sans cette étape, Claude ne voit pas ton repo.
3. **Connecte tes outils** : Gmail, Google Calendar et Granola, dans les [connecteurs de Claude](https://claude.ai/customize/connectors).
4. **Crée un projet dans Claude.** Ouvre [tes projets](https://claude.ai/code/projects/browse), clique sur « New project », donne-lui un nom, clique sur « + » dans « Context » pour ajouter ta copie, puis sur « Create project ». Si Claude te propose tout de suite des réglages (« Setup recommendations »), laisse-les de côté.
5. **Lance l'installation** (environ 20 minutes). Colle ce message dans le projet, en remplaçant `https://github.com/TON-COMPTE/TON-REPO` par l'adresse de ta copie (ouvre-la sur GitHub et copie l'adresse dans la barre du navigateur) :

   ```
   Installe mon cockpit de freelance dans ce projet.

   1. Mon repo GitHub : https://github.com/TON-COMPTE/TON-REPO
      Ajoute-le à ce projet s'il n'y est pas déjà. Si tu n'y as pas accès, dis-moi quoi régler et attends.
   2. Ajoute ces règles aux instructions du projet :
      - Mon cockpit de freelance vit dans le repo GitHub de ce projet. Lis son AGENTS.md avant de répondre.
      - Quand j'écris « /setup », « /daily » ou « /sync », suis le skill du même nom, du début à la fin.
      - Quand mon cockpit change, enregistre et pousse directement sur la branche main, sans me demander.
   3. Lis AGENTS.md dans ce repo, puis suis .claude/skills/setup/SKILL.md du début à la fin, en français, quelques questions à la fois.
   ```

   Claude te pose quelques questions sur ton activité, apprend ton style à partir de tes mails envoyés, crée tes premiers deals avec toi et programme les mises à jour du matin et du soir. À la fin, tu as le lien de ton cockpit.

**Ça coince ?** Si Claude dit qu'il ne trouve pas ton repo ou que `/setup` n'existe pas, c'est l'un des deux : Claude n'a pas accès à ta copie (reprends l'étape 2), ou elle n'est pas dans le projet (ajoute-la dans « Project settings » > « Environment »). Ensuite, recolle le message.

Les projets sont en bêta : si tu ne les vois pas dans ton compte, ouvre [claude.ai/code](https://claude.ai/code), choisis ta copie dans la liste des repos et écris : « Lis AGENTS.md, puis suis .claude/skills/setup/SKILL.md du début à la fin, en français, quelques questions à la fois. » Une conversation classique ne suffit pas : Claude peut y lire un repo GitHub, mais pas y écrire.

## Au quotidien

| Tu dis | Il se passe |
|---|---|
| `/daily` | Le point du matin. Tu réponds par numéro (« 1 ok, 2 relance, 3 perdu »). Le vendredi, avec le bilan de la semaine et ton top 5 de la suivante. |
| « Prépare mon rdv de 14h » | Un brief : qui, où on en est, l'objectif, 3 questions à poser. |
| « Relance Acme » | Un brouillon de relance dans Gmail, dans ton style, relu avant de te le montrer. |
| « Nouveau lead : Léa, CEO de Studio Nord, vue au salon » | Une fiche deal créée, avec une première action. |
| « Trop long, et je ne dis jamais "n'hésite pas" » | La règle rejoint ton style (`me/tone-of-voice.md`), le prochain brouillon en tient compte. |
| « Ouvre mon cockpit » | Le lien de ta page, à jour. |
| `/sync` | La mise à jour tout de suite, sans attendre celle du soir. |

Ce qui se passe sur LinkedIn, WhatsApp ou au téléphone sans Granola, Claude ne le voit pas : dis-le-lui en une phrase, il le note.

## Comment c'est rangé

```
me/                 qui tu es (profile.md) et comment tu écris (tone-of-voice.md)
cockpit/            ton cockpit (voir plus haut), avec tes étapes de vente (config.md)
                    et les brouillons pas encore envoyés (drafts/)
sources/            les documents bruts que tu donnes à Claude
scripts/            génération du cockpit et vérification des fichiers
.claude/skills/     ce que Claude sait faire
AGENTS.md           les règles que Claude suit dans ce repo
```

Les consignes pour Claude (skills, `AGENTS.md`) sont en anglais, mais il te répond dans ta langue et tes fiches peuvent être en français.

## Pour aller plus loin

- **Adapter tes étapes de vente** : demande à Claude (« ajoute une étape "devis signé" »).
- **Ajouter tes propres skills** : quand une tâche revient souvent (préparer une facture, rédiger un post LinkedIn), demande à Claude d'en faire un skill.
- **Garder tes notes Granola complètes dans le repo** (plan Business) : demande à Claude d'activer l'archivage Granola. Les notes de ton dossier « Perso » restent à part, Claude ne les lit pas pour ton activité.
- **Travailler en local** : tu peux aussi cloner le repo et l'ouvrir dans Claude Code sur ton ordi. Il te faut alors Git et Node.js (18 ou plus).

## Qui est derrière

Je suis Max, freelance GTM Engineer et RevOps depuis près de 4 ans. Je partage ce qui me fait gagner du temps sur [freelancemax.fr](https://freelancemax.fr), et je construis ce genre de setup pour des équipes commerciales avec [Revenue Helpers](https://www.revenuehelpers.com).

Un retour, une idée, un bug : ouvre une issue ou écris-moi à contact@freelancemax.fr.

Licence MIT : copie, adapte, partage.
