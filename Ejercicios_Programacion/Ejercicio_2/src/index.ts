// Importamos los archivo enum, todo lo puse de manera más modularizada, para tener un código limpio
import { GeneroCine } from "./enums/GeneroCine.js";
import { PaisCine } from "./enums/PaisCine.js";
import { RESET, FG_CYAN, BG_MAGENTA, BRIGHT } from "./colorLetra/colorLetra.js";


// Función para imprimir los enum de los generos de peliculas y el país
function mostrar<T>(titulo: string, enumPelicula: T){
    
    /** Agregamos Color, Fondo a las letras y El texto lo pasamos todo a Mayuscula,
     *  aunque es con fines para agregar algo extra en el ejercicio
    */
    console.log(`\n${BG_MAGENTA}${BRIGHT} 🎉🎬 ${titulo.toUpperCase()} 🍿🌍 ${RESET}`);
    console.log(`${FG_CYAN}-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-${RESET}`);

    for (const key in enumPelicula) {

        // Agregamos ${BRIGHT} para el texto sea negrita
        console.log(`🔸 ${BRIGHT} ${enumPelicula[key as keyof T]}`);
    }
}


// Aquí mostrare todo por consola, GeneroCine y PaisCine que viene de otro archivo
mostrar('Género de Cine', GeneroCine)
mostrar('Países', PaisCine);