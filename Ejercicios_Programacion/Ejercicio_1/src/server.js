// Este es el archivo principal de node donde va arrancar el servidor

// Esto son los archivos importado de node
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Archivos importados, de metodos y funciones de otros archivos, con el fin de modularizar y tener el código más limpio
import { serveFile } from './lib/serveFile.js';
import { handleFavoritePost } from './handlers/favoriteHandlers.js';

// Obtener el directorio actual (__dirname) para construir rutas absolutas.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let lastAnimal = ""; // almacenamiento temporal en momoria, es decir, almaceno el ultimo animal enviado

// Creamos el servidor
const server = http.createServer((req, res) => {
//   console.log(`${req.method} ${req.url}`);

  // Servir CSS y JS, estos estan en la carpeta public
  if (req.url.startsWith("/css/") || req.url.startsWith("/js/")) {
    const filePath = path.join(__dirname,".." ,"public", req.url);
    if (fs.existsSync(filePath)) {

      // Acá determinamos si termina en .css si no en javascript
      const contentType = req.url.endsWith('.css') ? 'text/css' : 'text/javascript'

      serveFile(res, filePath, contentType);
      return;
    }
  }

  // GET / -> formulario
  if (req.method === "GET" && (req.url === "/" || req.url === "index.html")) {
    serveFile(res, path.join(__dirname, ".." ,"views", "form.html"));
    return;
  }

  // Si es POST, procesamos los datos del formulario /favorite
  if (req.method === "POST" && req.url === "/favorite") {
    handleFavoritePost(req, res, (animal)=> {
      lastAnimal = animal;
    });
    return;
  }

  // si es GET, procesamos el resultado en /show
  if (req.method === "GET" && req.url === "/show") {
    serveFile(res, path.join(__dirname, '..' ,"views", "show.html"), "text/html", {
      "\\{\\{animal\\}\\}": lastAnimal,
    });
    return;
  }

  // Si no coincide, 404
  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("404 - No Encontrado");

});

// Corremos el servidor en el puerto 3000
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});