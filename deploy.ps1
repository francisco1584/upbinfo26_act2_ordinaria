# Despliegue completo en GitHub Pages (Windows PowerShell)
# Uso:  .\deploy.ps1
param(
  [string]$Usuario = "francisco1584",               # tu usuario de GitHub
  [string]$Repo = "upbinfo26_act2_ordinaria"                 # nombre del repositorio (fija la URL)
)
$ErrorActionPreference = "Stop"

Write-Host "1/5 Instalando dependencias..."
npm ci

Write-Host "2/5 Pasando las pruebas..."
npx ng test --watch=false

Write-Host "3/5 Preparando git..."
if (-not (Test-Path .git)) { git init | Out-Null }
git add -A
git commit -m "upbinfo26 Actividad 2 ordinaria - Galería Angular" 2>$null
git branch -M main

Write-Host "4/5 Creando y subiendo el repositorio publico..."
if (Get-Command gh -ErrorAction SilentlyContinue) {
  # Con GitHub CLI (gh auth login hecho antes) crea el repo y sube el codigo
  gh repo create "$Repo" --public --source . --remote origin --push
} else {
  # Sin gh: crea antes el repo VACIO y PUBLICO en https://github.com/new
  git remote remove origin 2>$null
  git remote add origin "https://github.com/$Usuario/$Repo.git"
  git push -u origin main
}

Write-Host "5/5 Publicando en GitHub Pages (rama gh-pages)..."
npx ng deploy --base-href="/$Repo/"

$url = "https://$Usuario.github.io/$Repo/"
Write-Host "Listo. Si es la primera vez: Settings > Pages > Branch gh-pages / (root) > Save"
Write-Host "URL publica: $url  (puede tardar 1-2 minutos)"
Start-Process $url
