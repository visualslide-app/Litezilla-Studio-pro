# LiteZilla Studio Pro

Editor de arte con puntos y plantillas para tableros de clavijas LED.
La aplicación es un único `public/index.html`; la biblioteca en la nube usa un Worker con D1.

## Estructura

- `public/index.html`: la aplicación completa
- `src/worker.js`: sirve los archivos y la API `/api/assets` (Cloudflare D1)
- `schema.sql`: tabla de la biblioteca
- `wrangler.jsonc`: configuración de Cloudflare

## Repositorio en GitHub

GitHub no admite espacios en el nombre, así que se usa `Litezilla-Studio-pro`.

```bash
cd Litezilla-Studio-pro
git init -b main
git add .
git commit -m "LiteZilla Studio: versión inicial"
gh repo create Litezilla-Studio-pro --private --source=. --push
```

## Desplegar en Cloudflare

```bash
npx wrangler d1 create litezilla          # copia el database_id en wrangler.jsonc
npx wrangler d1 execute litezilla --remote --file=schema.sql
npx wrangler deploy
```

Para despliegue automático: Workers & Pages → Import a repository → este repositorio.
Comando de despliegue: `npx wrangler deploy`.

## Biblioteca de activos

Sin la API (por ejemplo, abriendo `index.html` directamente), la biblioteca guarda en el
navegador (localStorage) y avisa de ello. Con el Worker y D1 se guarda en la nube.
La API no tiene autenticación: cualquiera con la URL puede leer y escribir. Protégela con
Cloudflare Access o añade un token antes de compartir el sitio.
