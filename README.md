# Polysharp Style Guide

Le site des conventions de code Polysharp, avec Fumadocs et Astro.

```bash
bun install
bun run dev
```

Le site s'ouvre sur http://localhost:4321.

## Ajouter une page

1. Créer un fichier `.mdx` dans `content/docs/front` ou `content/docs/back`, avec un `title`, une `description` et une `icon` (un nom d'icône [Lucide](https://lucide.dev/icons), comme `FolderTree`).
2. Dans `front`, ajouter son nom dans `meta.json`, qui fixe l'ordre du menu. Dans `back`, elle apparaît toute seule.

Dans `meta.json`, une ligne `---[Icone]Nom---` ouvre un groupe du menu.

## Ajouter une section

Créer un dossier dans `content/docs` avec un `meta.json` qui contient `"root": true`, puis l'ajouter dans `content/docs/meta.json`. Son onglet apparaît en haut du site.

## Autres commandes

| Commande            | Effet                          |
| ------------------- | ------------------------------ |
| `bun run build`     | Construire le site dans `dist` |
| `bun run preview`   | Lancer le site construit       |
| `bun run typecheck` | Vérifier les types             |
| `bun run format`    | Mettre en forme les fichiers   |

## Pour une IA

`/llms-full.txt` contient toutes les règles en un seul fichier texte. Ajouter `.md` à l'adresse d'une page donne sa version Markdown.
