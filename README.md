# LiteZilla Studio Pro

Editor de arte con puntos y plantillas para tableros de clavijas LED. Sitio estático, sin build.

## Estructura

- `public/index.html`: la aplicación completa
- `wrangler.jsonc`: configuración de Cloudflare

## Crear el repositorio en GitHub

GitHub no admite espacios ni mayúsculas arbitrarias en el nombre, así que se usa `Litezilla-Studio-pro`.

```bash
cd Litezilla-Studio-pro
git init -b main
git add .
git commit -m "LiteZilla Studio: versión inicial"
gh repo create Litezilla-Studio-pro --private --source=. --push
```

Sin la CLI `gh`: crea el repositorio vacío en github.com y ejecuta
`git remote add origin <URL>` y `git push -u origin main`.

## Desplegar en Cloudflare

Opción A, conectada a GitHub (despliegue automático en cada push):
Cloudflare Dashboard → Workers & Pages → Create → Import a repository → elige `Litezilla-Studio-pro`.
Comando de build: vacío. Directorio de salida: `public`.

Opción B, desde la terminal:

```bash
npx wrangler deploy
```

## Siguientes pasos

Biblioteca en la nube: añadir una base D1 y una función en `functions/api/assets.js`.
Importación de imágenes, patrones, lazo, texto y limitador por máscara siguen pendientes.
