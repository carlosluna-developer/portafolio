const boton = document.getElementById('boton-tema');

function cambiarTema(){document.body.classList.toggle('oscuro');

    if (document.body.classList.contains('oscuro')) {
        boton.textContent = '☀️ Modo claro';
        
    } else {
        boton.textContent = '🌙 Modo oscuro';
    }
}

boton.addEventListener('click', cambiarTema)