#!/usr/bin/env bash
# Despliegue completo en GitHub Pages (Linux/macOS)
# Uso:  ./deploy.sh [usuario] [nombre-repo]
set -euo pipefail
USUARIO="${1:-francisco1584}"                 # tu usuario de GitHub
REPO="${2:-upbinfo26_act2_ordinaria}"                  # nombre del repositorio (fija la URL)

npm ci                                         # 1. dependencias
npx ng test --watch=false                      # 2. pruebas
[ -d .git ] || git init                        # 3. git
git add -A && (git commit -m "upbinfo26 Actividad 2 ordinaria - Galería Angular" || true) && git branch -M main
if command -v gh >/dev/null; then              # 4. repo público
  gh repo create "$REPO" --public --source . --remote origin --push
else
  git remote remove origin 2>/dev/null || true
  git remote add origin "https://github.com/$USUARIO/$REPO.git"   # créalo antes vacío en github.com/new
  git push -u origin main
fi
npx ng deploy --base-href="/$REPO/"            # 5. publica en gh-pages
echo "URL: https://$USUARIO.github.io/$REPO/  (Settings > Pages > gh-pages si es la primera vez)"
