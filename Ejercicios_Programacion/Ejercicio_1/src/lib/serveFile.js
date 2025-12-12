// Archivo importado de node
import fs from 'fs/promises';

// Función donde se exporta serveFile
export async function serveFile(res, filePath, contentType = 'text/html', replaceMap = {}){
    // try es para el manejo de errores, si llega a catch es porque detecto un error
    try{
        // Lectura de archivos readFile, readFile = Lee archivo
        let data = await fs.readFile(filePath, 'utf-8');


        // Acá se reemplaza todas las claves ( {{animal}}) encontradas en el mapa de reemplazo por su valor correspondiente.
        Object.keys(replaceMap).forEach((key)=> {
            data = data.replace( new RegExp(key, 'g'), replaceMap[key]);
        });

        // Envio con existo de la Respuesta
        res.writeHead(200, {'Content-Type': contentType});
        // console.log("Console pasa por aquí");

        // Envio con Existo de la Respuesta
        res.end(data);

        // El catch es para que atrape los errores
    } catch (err){
        res.writeHead(500, {'Content-Type': 'text/plain'});

        // Se envía un mensaje de error simple al usuario
        res.end('Error interno del servidor');
    }
}
