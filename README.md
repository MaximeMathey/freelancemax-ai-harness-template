# L'AI Harness du freelance

Ton cockpit de freelance : tes prospects, tes clients et tes prochaines actions au même endroit, tenus à jour par Claude pendant que tu bosses.

**En semaine, matin et soir, le cockpit se met à jour tout seul.** Claude lit tes notes Granola, tes mails et ton agenda. Il complète tes deals, crée tes tâches et, s'il y a une suite après un call, prépare le mail de récap dans Gmail. Un nouveau prospect ou un changement d'étape attend ton ok.

**Le matin, tu tapes `/daily`.** En moins de 20 lignes, tu as :

- ce qui a bougé depuis hier, et ce que Claude te demande de trancher ;
- tes rendez-vous du jour, et un brief sur demande pour chaque prospect ;
- ce que tu as à faire aujourd'hui, sans les mails que tu as déjà envoyés ;
- les relances à faire : tu réponds « relance », le brouillon arrive dans Gmail, dans ton style.

Le vendredi, le daily fait aussi le bilan de ta semaine et prépare la suivante.

Ce modèle est tiré du système que j'utilise tous les jours pour mon activité de freelance GTM Engineer. Tout est en fichiers texte (Markdown) dans un repo GitHub : tu gardes tout, même si tu changes d'IA demain.

## Le cockpit

C'est le dossier `cockpit/`. Tu peux le lire sur GitHub, ou demander à Claude ce qu'il y a dedans.

| | Ce que tu y trouves |
|---|---|
| **Pipeline** (`pipeline.md`) | Tous tes deals ouverts : étape, montant, prochaine action, dernier contact, et ce qui cloche (relance en retard, montant manquant). |
| **Prochaines actions** (`next-steps.md`) | Tes relances et tes tâches dans une seule liste, classées en P1 (maintenant), P2 (cette semaine) et P3 (plus tard). |
| **Deals** (`deals/`) | Une fiche par prospect ou client, avec le contexte, les personnes et l'historique daté. |
| **Tâches** (`tasks.md`) | Le reste : factures, contenu, réseau. |
| **Journal** (`journal/`) | Le bilan de chaque semaine. |

Le pipeline et les prochaines actions se génèrent à partir des fiches et des tâches : tu ne mets rien à jour à la main.

## Ce que Claude sait faire

| | |
|---|---|
| **Réunions** | Tes notes Granola deviennent des mises à jour de deals, des tâches et un brouillon de récap. |
| **Agenda** | Ton programme relié à tes deals, et un brief sur demande avant un rendez-vous prospect. |
| **Mails** | Les réponses sur tes deals, la vérification de ce que tu as déjà envoyé, et des brouillons de relance ou de réponse dans Gmail. |
| **Ton style** | Claude analyse tes mails envoyés pour écrire comme toi. Quand tu corriges un brouillon, la règle est notée et appliquée au suivant. |

Claude n'envoie rien et ne touche pas à ton agenda sans ton accord explicite.

## Ce qu'il te faut

- **Un abonnement Claude Pro ou Max.** Tout se passe dans l'appli Claude, sur le web, sur ton ordi ou sur ton téléphone. Rien à installer.
- **Un compte GitHub** (gratuit), connecté à Claude.
- **Gmail et Google Calendar**, connectés à Claude.
- **Granola** pour tes notes de réunion, connecté aussi. Le plan gratuit suffit pour commencer : Claude lit tes notes et résumés des 30 derniers jours. Le plan Business (14 $ par mois et par utilisateur, tarifs 2026) ajoute la transcription complète, tout l'historique et l'API. Pas encore sur Granola ? [Granola avec mon lien](https://go.granola.ai/maxime-mathey) (lien d'affiliation : si tu t'inscris par ce lien, Granola me rémunère). Sans Granola, ça marche aussi : tu racontes ton call à Claude.

## Installation

1. **Crée ta copie en privé.** Sur cette page GitHub : « Use this template » → « Create a new repository » → coche **Private**. Ton pipeline et tes notes de réunion vont vivre dedans : jamais en public.
2. **Ouvre-la dans Claude.** Va sur [claude.ai/code](https://claude.ai/code) (ou l'onglet Code de l'appli), connecte GitHub, puis installe l'appli GitHub de Claude quand on te le propose et donne-lui accès à ta copie. Elle apparaît alors dans la liste des repos : choisis-la.
3. **Connecte tes outils** : Gmail, Google Calendar et Granola, dans les [connecteurs de Claude](https://claude.ai/customize/connectors).
4. **Tape `/setup`** (environ 20 minutes). Claude te pose quelques questions sur ton activité, apprend ton style à partir de tes mails envoyés, crée tes premiers deals avec toi et programme les mises à jour du matin et du soir.

Pourquoi l'onglet Code et pas une conversation classique ? Dans une conversation classique, Claude peut lire un repo GitHub mais pas y écrire : il ne pourrait pas tenir ton cockpit à jour. Tu n'as pas de code à écrire pour autant, tu lui parles normalement.

## Au quotidien

| Tu dis | Il se passe |
|---|---|
| `/daily` | Le point du matin. Tu réponds par numéro (« 1 ok, 2 relance, 3 perdu »). Le vendredi, avec le bilan de la semaine et ton top 5 de la suivante. |
| « Prépare mon rdv de 14h » | Un brief : qui, où on en est, l'objectif, 3 questions à poser. |
| « Relance Acme » | Un brouillon de relance dans Gmail, dans ton style, relu avant de te le montrer. |
| « Nouveau lead : Léa, CEO de Studio Nord, vue au salon » | Une fiche deal créée, avec une première action. |
| « Trop long, et je ne dis jamais "n'hésite pas" » | La règle rejoint ton style (`me/tone-of-voice.md`), le prochain brouillon en tient compte. |
| `/sync` | La mise à jour tout de suite, sans attendre celle du soir. |

Ce qui se passe sur LinkedIn, WhatsApp ou au téléphone sans Granola, Claude ne le voit pas : dis-le-lui en une phrase, il le note.

## Comment c'est rangé

```
me/                 qui tu es (profile.md) et comment tu écris (tone-of-voice.md)
cockpit/            ton cockpit (voir plus haut), avec tes étapes de vente (config.md)
                    et les brouillons pas encore envoyés (drafts/)
sources/            les documents bruts que tu donnes à Claude
scripts/            génération du pipeline et vérification des fichiers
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
