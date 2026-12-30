# L'AI Harness du freelance (version light)

Ton suivi commercial et ton admin, tenus à jour par Claude pendant que tu bosses pour tes clients.

Chaque matin, tu tapes `/daily` et tu as, en moins de 20 lignes :

- tes rendez-vous du jour, et un brief sur demande pour chaque prospect ;
- les réponses reçues sur tes deals, et ce qu'elles changent ;
- ce que tu as à faire aujourd'hui, sans les mails que tu as déjà envoyés ;
- les relances à faire : tu réponds « relance », le brouillon arrive dans Gmail, dans ton style.

Après un call, tu dis « j'ai eu un call avec Camille » : Claude lit tes notes Granola, met à jour le deal, crée les tâches et, s'il y a une suite, prépare le mail de récap dans Gmail. Tu relis, tu envoies.

C'est une version allégée du setup que j'utilise tous les jours pour mon activité de freelance GTM Engineer. Tout est en fichiers texte (Markdown) dans un repo GitHub : tu gardes tout, même si tu changes d'IA demain.

## Ce qu'il y a dedans

| | Ce que ça fait pour toi |
|---|---|
| **Pipeline** | Une fiche par prospect ou client (`cockpit/deals/`), avec l'étape, le montant, la prochaine action et son historique. La vue d'ensemble se génère toute seule (`cockpit/pipeline.md`). |
| **Tâches** | Tes actions hors deals (factures, contenu, réseau) dans `cockpit/tasks.md`, classées avec tes relances en P1 / P2 / P3 (`cockpit/next-steps.md`). |
| **Granola** | Tes notes de réunion deviennent des mises à jour de deals, des tâches et un brouillon de récap. |
| **Agenda** | Ton programme du jour ou de la semaine, relié à tes deals, et un brief sur demande avant un rendez-vous prospect. |
| **Mails** | Les réponses sur tes deals, la vérification de ce que tu as déjà envoyé, et des brouillons de relance ou de réponse dans Gmail. |
| **Ton style** | Claude analyse tes mails envoyés pour écrire comme toi. Chaque fois que tu corriges un brouillon, la règle est notée et appliquée au suivant. |

Claude n'envoie rien et ne touche pas à ton agenda sans ton accord explicite.

## Ce qu'il te faut

- **Claude** (offre Pro ou Max, Claude Code inclus), dans le terminal, l'appli desktop ou sur le web.
- **Un compte GitHub** (gratuit).
- **Git et Node.js** (18 ou plus), si tu l'installes sur ton ordi. Avec Claude Code sur le web, rien à installer.
- **Gmail et Google Calendar**, connectés à Claude.
- **Granola** pour tes notes de réunion, connecté aussi. Le plan gratuit suffit pour commencer : Claude lit tes notes et résumés des 30 derniers jours. Le plan Business (14 $ par mois et par utilisateur, tarifs 2026) ajoute la transcription complète, tout l'historique et l'API. Pas encore sur Granola ? [Granola avec mon lien](https://go.granola.ai/maxime-mathey) (lien d'affiliation : si tu t'inscris par ce lien, Granola me rémunère). Sans Granola, ça marche aussi : tu racontes ton call à Claude.

## Installation

1. **Crée ta copie en privé.** Sur cette page GitHub : « Use this template » → « Create a new repository » → coche **Private**. Ton pipeline et tes notes de réunion vont vivre dedans : jamais en public.
2. **Ouvre-la dans Claude Code.** Clone ton repo sur ton ordi (ou ouvre-le dans Claude Code sur le web), puis lance Claude Code dans le dossier.
3. **Connecte tes outils** : Gmail, Google Calendar et Granola, dans les connecteurs de Claude.
4. **Tape `/setup`** (environ 20 minutes). Claude te pose quelques questions sur ton activité, analyse ton style à partir de tes mails envoyés, et crée tes premiers deals avec toi.

## Au quotidien

Tu parles à Claude normalement. Quelques phrases qui marchent :

| Tu dis | Il se passe |
|---|---|
| `/daily` | Le point du matin : agenda, réponses, P1, relances. Tu réponds par numéro (« 1 ok, 2 relance, 3 perdu »). |
| « J'ai eu un call avec Camille d'Acme » | Notes Granola lues, deal mis à jour, tâches créées, récap en brouillon s'il y a une suite. |
| « Prépare mon rdv de 14h » | Un brief : qui, où on en est, l'objectif, 3 questions à poser. |
| « Relance Acme » | Un brouillon de relance dans Gmail, dans ton style, relu avant de te le montrer. |
| « Envoyé » / « c'est fait » | L'action est cochée, la suite est planifiée (par défaut : surveiller la réponse dans 7 jours). |
| « Nouveau lead : Léa, CEO de Studio Nord, vue au salon » | Une fiche deal créée, avec une première action. |
| « Trop long, et je ne dis jamais "n'hésite pas" » | La règle rejoint ton style (`me/tone-of-voice.md`), le prochain brouillon en tient compte. |
| `/weekly` (le vendredi) | Le bilan de la semaine, le ménage du pipeline et ton top 5 de la semaine suivante. |

## Comment c'est rangé

```
me/                 qui tu es (profile.md) et comment tu écris (tone-of-voice.md)
cockpit/
  deals/            une fiche par prospect ou client (_closed/ pour les terminés)
  tasks.md          tes tâches hors deals
  pipeline.md       vue générée : ton pipeline et ce qui cloche
  next-steps.md     vue générée : quoi faire maintenant (P1 / P2 / P3)
  config.md         tes étapes de vente et tes règles de priorité
  drafts/           les brouillons pas encore envoyés
  journal/          un bilan par semaine
sources/            notes de réunion brutes (si tu actives la synchro Granola)
scripts/            génération des vues, vérification des fichiers, synchro Granola
.claude/skills/     ce que Claude sait faire : setup, daily, update-deal, meeting-notes,
                    calendar, inbox, tone-of-voice, review-outgoing, weekly-review
AGENTS.md           les règles que Claude suit dans ce repo
```

Les consignes pour Claude (skills, `AGENTS.md`) sont en anglais, mais il te répond dans ta langue et tes fiches peuvent être en français.

## Pour aller plus loin

- **Adapter tes étapes de vente** : demande à Claude (« ajoute une étape "devis signé" »). Il met à jour tes étapes.
- **Un daily automatique** : demande à Claude de créer une tâche planifiée qui lance `/daily` chaque matin en semaine. Tu trouves le point prêt en arrivant.
- **Synchro Granola dans le repo** (optionnel) : si tu as le plan Granola Business, qui donne accès à l'API, ajoute ta clé dans les secrets du repo GitHub (`GRANOLA_API_KEY`, jamais dans un fichier) et crée la variable `GRANOLA_SYNC` avec la valeur `on`. Toutes les heures en journée, en semaine, tes notes arrivent dans `sources/`, et n'importe quelle IA pourra les relire plus tard. Les notes de ton dossier Granola « Perso » vont dans `sources/personal/`, que Claude ne lit jamais pour ton activité.
- **Ajouter tes propres skills** : quand une tâche revient souvent (préparer une facture, rédiger un post LinkedIn), demande à Claude d'en faire un skill.

## Qui est derrière

Je suis Max, freelance GTM Engineer et RevOps depuis près de 4 ans. Je partage ce qui me fait gagner du temps sur [freelancemax.fr](https://freelancemax.fr), et je construis ce genre de setup pour des équipes commerciales avec [Revenue Helpers](https://www.revenuehelpers.com).

Un retour, une idée, un bug : ouvre une issue ou écris-moi à contact@freelancemax.fr.

Licence MIT : copie, adapte, partage.
