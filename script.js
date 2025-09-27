const fecha = document.querySelector('#fecha')
const lista = document.querySelector('#lista')
const elemento = document.querySelector('#elemento')
const input = document.querySelector('#input')
const botonEnter = document.querySelector('#boton-enter')
const check = 'fa-check-circle'
const uncheck = 'fa-circle'
const lineThrough = 'line-through'
let LIST

let id 


const FECHA = new Date ()
fecha.innerHTML = FECHA.toLocaleDateString('es-MX',{weekday: 'long', month: 'short', day:'numeric'})

//Funcion agregar tarea

function agregarTarea (tarea,id,realizado,eliminado){
    if(eliminado){
        return
    }

    const REALIZADO = realizado ?check :uncheck
    const LINE = realizado ?lineThrough :''

    const elemento = `<li id="elemento">
                <i class="far ${REALIZADO}" data="realizado" id="${id}"></i>
                <p class="text ${LINE}">${tarea}</p>
                <i class="fas fa-trash de" data="eliminado" id="${id}"></i> 
            </li> `
    
    lista.insertAdjacentHTML("beforeend", elemento)
}


function guardarEdicion(inputElement, id) {
    const nuevoTexto = inputElement.value.trim();  // Obtener texto sin espacios extras

    if (nuevoTexto.length > 0) {
        // Actualizar la tarea en la lista
        LIST[id].nombre = nuevoTexto;

        // Crear nuevo <p> con el texto actualizado
        const pNuevo = document.createElement('p');
        pNuevo.className = 'text';

        // Si la tarea está marcada como realizada, poner línea tachada
        if (LIST[id].realizado) pNuevo.classList.add(lineThrough);

        pNuevo.textContent = nuevoTexto;

        // Reemplazar el input por el nuevo <p>
        inputElement.replaceWith(pNuevo);

        // Guardar en localStorage
        localStorage.setItem('TODO', JSON.stringify(LIST));
    } else {
        // Si el nuevo texto está vacío, cancelar la edición (restaurar texto original)
        cancelarEdicion(inputElement, LIST[id].nombre);
    }
}


function cancelarEdicion(inputElement, textoOriginal) {
    const pNuevo = document.createElement('p');
    pNuevo.className = 'text';
    pNuevo.textContent = textoOriginal;

    // Si la tarea estaba realizada, mantenemos la línea tachada
    const id = inputElement.parentNode.querySelector('i[data="realizado"]').id;
    if (LIST[id].realizado) pNuevo.classList.add(lineThrough);

    inputElement.replaceWith(pNuevo);
}


//Funcion de tarea Realizada

function tareaRealizada(element) {
    element.classList.toggle(check)
    element.classList.toggle(uncheck)
    element.parentNode.querySelector('.text').classList.toggle(lineThrough)
    LIST[element.id].realizado = LIST[element.id].realizado ?false :true
}

//Funcion de tarea Eliminada

function tareaEliminada(element){
    element.parentNode.parentNode.removeChild(element.parentNode)
    LIST[element.id].eliminado = true
    console.log(LIST)
}

function editarTarea(pElement) {
    const id = pElement.parentNode.querySelector('i[data="realizado"]').id;  // Obtener el id de la tarea
    const tareaActual = pElement.textContent;  // Guardar texto actual

    // Crear un input con el texto actual
    const inputEdit = document.createElement('input');
    inputEdit.type = 'text';
    inputEdit.value = tareaActual;
    inputEdit.className = 'input-edit';  // (Luego ponemos estilos)

    // Reemplazar el <p> por el input
    pElement.replaceWith(inputEdit);

    // Dar foco al input para que se pueda editar inmediatamente
    inputEdit.focus();

    // Cuando se presiona una tecla dentro del input
    inputEdit.addEventListener('keyup', function(event) {
        if (event.key === 'Enter') {
            guardarEdicion(inputEdit, id);  // Guardar cambios al presionar Enter
        } else if (event.key === 'Escape') {
            cancelarEdicion(inputEdit, tareaActual);  // Cancelar edición con Escape
        }
    });

    // Cuando el input pierde el foco, también guardamos cambios
    inputEdit.addEventListener('blur', function() {
        guardarEdicion(inputEdit, id);
    });
}



//habilitar el boton 

botonEnter.addEventListener('click', ()=> {
    const tarea = input.value
    if(tarea){
        agregarTarea(tarea,id,false,false)
        LIST.push({
            nombre : tarea,
            id : id,
            realizado : false,
            eliminado : false
        })
        localStorage.setItem('TODO',JSON.stringify(LIST))
        id++
        input.value = ''
    }

})

document.addEventListener('keyup', function (event) {
    if (event.key=='Enter'){
        const tarea = input.value
        if(tarea) {
            agregarTarea(tarea,id,false,false)
        LIST.push({
            nombre : tarea,
            id : id,
            realizado : false,
            eliminado : false
        })
        localStorage.setItem('TODO',JSON.stringify(LIST))
     
        input.value = ''
        id++
        console.log(LIST)
        }
    }
    
})


lista.addEventListener('click',function(event){
    const element = event.target 
    const elementData = element.attributes.data.value
    console.log(elementData)
    
    if(elementData == 'realizado') {
        tareaRealizada(element)
    }
    else if(elementData == 'eliminado') {
        tareaEliminada(element)
        console.log("elimnado")
    }
    localStorage.setItem('TODO',JSON.stringify(LIST))
})


//modificar
lista.addEventListener('dblclick', function(event) {
    if (event.target.classList.contains('text')) {
        editarTarea(event.target);
    }
});


let data = localStorage.getItem('TODO')
if(data){
    LIST = JSON.parse(data)
    console.log(LIST)
    id = LIST.length
    cargarLista(LIST)
}else {
    LIST = []
    id = 0
}


function cargarLista(array) {
    array.forEach(function(item){
        agregarTarea(item.nombre,item.id,item.realizado,item.eliminado)
    })
}