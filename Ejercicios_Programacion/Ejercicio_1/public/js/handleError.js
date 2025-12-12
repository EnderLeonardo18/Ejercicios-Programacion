// Este es para ajustar errores

export function initValidation() {
    const inputAnimal = document.getElementById('animal');

    if (!inputAnimal) {
        console.error("Error: Elemento con ID 'animal' no encontrado.");
        return;
    }

    // Escuchamos cuando el navegador intenta mostrar un error de validación
    inputAnimal.addEventListener('invalid', function(event) {
        // Detiene el mensaje de error por defecto del navegador, ya que estoy evitando que me muestre el mensaje en ingles
        event.preventDefault(); 
        
        // Verifico el error
        if (inputAnimal.validity.patternMismatch) {
            // Establece tu mensaje personalizado en español
            // Hago que el mensaje sea personalizado y en español, en vez del mensaje por defecto
            inputAnimal.setCustomValidity("¡Error! Solo se permiten letras.");
        } else {
            inputAnimal.setCustomValidity(''); 
        }
        
        // Muestra el mensaje personalizado
        inputAnimal.reportValidity();
    });

    // Limpia el mensaje de error cuando el usuario empieza a corregir
    inputAnimal.addEventListener('input', function() {
        inputAnimal.setCustomValidity('');
    });
}