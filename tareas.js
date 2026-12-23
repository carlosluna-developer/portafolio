const entrada = document.getElementById('entrada');
const boton = document.getElementById('agregar');
const lista = document.getElementById('lista');

function agregarTarea() {
    if (entrada.value.trim() === '') {
        return;
    }

    const tarea = document.createElement('li');
    tarea.textContent = entrada.value + '❌';
    tarea.addEventListener('click', function () {
        tarea.remove();
    })

    lista.appendChild(tarea);
    entrada.value = '';
}

boton.addEventListener('click', agregarTarea);

entrada.addEventListener('keydown', function(evento){
    if (evento.key === 'Enter') {
        agregarTarea();
    }
});