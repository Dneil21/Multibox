# Multibox online

Tu juego (`original/index.html`, sin tocar) + servidor multijugador Node.js/WebSocket. Sin cuentas: se entra, se pone nick y se juega.

- `public/index.html` → tu juego con la capa de red añadida (mismos controles, skins, tienda, ajustes, macros de ratón, Multibox).
- `server.js` → sirve el juego y el WebSocket (`/ws`) en un solo puerto. Única dependencia: `ws`.
- `test/test.js` → `npm test` (servidor + 2 clientes con el código real del juego).

## Probar en tu PC
    npm install
    npm start          # abre http://localhost:3000 en dos pestañas

## Qué se comparte entre jugadores
Posición, masa, nombre, color y skin de cada jugador **y de su Multibox**, el top, el minimapa, y comerse entre jugadores.
Siguen siendo **locales** (cada uno ve los suyos): comida, pinchos y masa lanzada con W. Los bots se apagan en línea.
El mapa lo fija el servidor (`MAP_SIZE`); el selector "Mapa" se bloquea mientras estás conectado.
Si no hay servidor (p. ej. en GitHub Pages) el juego funciona exactamente como antes.

## Subir a tu VPS (Ubuntu 22.04/24.04) con tu dominio
1. **DNS**: en tu proveedor crea un registro `A` de `TU_DOMINIO` (y `www`) → IP de la VPS.
2. **Node 20 + nginx** (en la VPS, como root):
       apt update && apt install -y nginx certbot python3-certbot-nginx
       curl -fsSL https://deb.nodesource.com/setup_20.x | bash - && apt install -y nodejs
3. **Subir el proyecto** (desde tu PC, sin `node_modules`):
       scp multibox-online.zip root@IP_VPS:/tmp/
   En la VPS:
       adduser --system --group --home /opt/multibox multibox
       apt install -y unzip && unzip /tmp/multibox-online.zip -d /tmp/mb && cp -r /tmp/mb/multibox-online/. /opt/multibox/
       cd /opt/multibox && npm ci --omit=dev && chown -R multibox:multibox /opt/multibox
4. **Servicio** (arranca solo y se reinicia):
       cp deploy/multibox.service /etc/systemd/system/ && systemctl daemon-reload && systemctl enable --now multibox
       curl http://127.0.0.1:3000/health        # debe responder "ok 0"
5. **nginx + HTTPS**:
       cp deploy/nginx.conf /etc/nginx/sites-available/multibox && nano /etc/nginx/sites-available/multibox   # pon tu dominio
       ln -s /etc/nginx/sites-available/multibox /etc/nginx/sites-enabled/ && nginx -t && systemctl reload nginx
       certbot --nginx -d TU_DOMINIO -d www.TU_DOMINIO
6. **Firewall**: `ufw allow OpenSSH && ufw allow 'Nginx Full' && ufw enable` (el 3000 no se abre: solo escucha en 127.0.0.1).
7. Abre `https://TU_DOMINIO` en dos dispositivos: deben verse entre sí. Logs: `journalctl -u multibox -f`.

## Tu GitHub Pages
No lo toques: seguirá siendo el juego de siempre. Cuando confirmes que `https://TU_DOMINIO` funciona, tienes dos opciones:
- Quedarte con el dominio como juego oficial (lo más simple), o
- Subir `public/index.html` a GitHub Pages y activar el online añadiendo antes del `<script>` principal:
  `<script>window.MB_WS='wss://TU_DOMINIO/ws'</script>` y arrancando el servidor con `ALLOWED_ORIGINS=https://TU_USUARIO.github.io`.
Para volver atrás en cualquier momento: `original/index.html`.

## Variables de entorno
`PORT` (3000) · `HOST` (0.0.0.0) · `MAP_SIZE` (44720) · `MAX_PLAYERS` (100) · `ALLOWED_ORIGINS` (lista separada por comas; vacío = cualquiera).

## Límites conocidos
- Comer entre jugadores lo decide el cliente que come y el servidor solo valida masa/distancia: razonable para un juego casual, no a prueba de tramposos.
- Skins por URL: los demás navegadores cargan esa imagen (ven la URL). Las subidas se envían reducidas.
- Un solo mundo (sala única). Con decenas de jugadores va bien; para cientos habría que filtrar por zona.
