// Archivo importado de node
import { parse as parseQS } from 'querystring'; // Se renombra parse como parseQS

// Función donde se exporta handleFavoritePost
export function handleFavoritePost(req, res, onSaved){ // onSaved es donde ejecuta los datos que ya han sido procesados
    // Creamos una variable donde se almacenara los datos de la solicitud POST
    let body = '';


    req.on('data', chunk => {

        // Se usa .toString() porque el chunk es un Buffer por defecto.
        body += chunk.toString();
        if(body.length > 1e6) req.socket.destroy();
    });

    req.on('end', () => {
        const parsed = parseQS(body);

        // Extrae el valor animal, en caso que este vacio, se usa "No indicado"
        const animal = (parsed.animal || '').trim() || 'No indicado';

        // Validaciones para que sea solo texto el input para agregar un animal
        const containsNumber = /\d/.test(animal);

        if(containsNumber){
            // En caso que detecte un número, devuelve un error
            res.writeHead(400, { 'Content-Type': 'text/plain' });
            res.end('Error: El Campo Animal no debe contener números')
            return;
        }

        onSaved(animal);  // Se llama a onSaved para guardar el animal procesado
        res.writeHead(302, {Location: '/show'});

        // En esta línea finalizamos la respuesta
        res.end();
    });
}