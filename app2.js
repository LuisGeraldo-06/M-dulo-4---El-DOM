// La lista de tareas: un arreglo de objetos.
const tareas = [
  { titulo: "Comprar café 2", prioridad: "alta", estado: "pendiente" },
  { titulo: "Leer 2", prioridad: "baja", estado: "completada" },
];

// ¿Es válido el título? (entre 3 y 80 caracteres)
function esTituloValido(titulo) {
  return titulo.length >= 3 && titulo.length <= 80;
}

// Crear una tarea solo si el título es válido. Devuelve true o false.
function crearTarea(titulo, prioridad) {
  if (!esTituloValido(titulo)) {
    console.log("Título no válido");
    return false;
  }
  tareas.push({ titulo: titulo, prioridad: prioridad, estado: "pendiente" });
  return true;
}

// Contar las pendientes.
function contarPendientes() {
  return tareas.filter(t => t.estado === "pendiente").length;
}

// Listar todas en la consola.

// function listar() {

//     let resultado = "";

//     for (const t of tareas) {

//         resultado += (`${t.titulo} (${t.prioridad}) - ${t.estado}`);

//     }

//     return resultado;
// }

function listar() {

  let resultado = "";
  for (const t of tareas) {
   console.log(`${t.titulo} (${t.prioridad}) - ${t.estado}`);
  }

  return resultado;

}

// Cambiar la página desde JavaScript

const titulo = document.querySelector("h1");
titulo.textContent = "Mis tareas de hoy";

// const primera = document.querySelector(".tasks");
// primera.classList.toggle("hecha");

const li = document.createElement("li");
li.textContent = "Preparar informe";
li.classList.add("tarea");

// const lista2 = document.querySelector("#lista-tareas");
// lista2.append(li);


// Pintar la lista del panel

const lista = document.querySelector("#lista-tareas");


// function renderTareas() {
//   lista.innerHTML = "";   
  
//     if (tareas.length === 0) {         // 1. vaciar lo que haya
//   lista.innerHTML = "<li>No hay tareas. Crea la primera.</li>";
//   return;
// }                                      
// for (const tarea of tareas) {
//     const li = document.createElement("li");
//     li.textContent = `${tarea.titulo} (${tarea.prioridad})`;
//     li.classList.add("tarea");
//      lista.append(li);

//     if (tarea.estado === "completada") {
//       li.classList.add("hecha");
//     }
//     lista.append(li);

// }

function renderTareas() {

    // 1. Limpiar la lista anterior
    lista.innerHTML = "";

    if (tareas.length === 0) {         // 1. vaciar lo que haya
    lista.innerHTML = "<li>No hay tareas. Crea la primera.</li>";
    return;
    }

    // 2. Recorrer el arreglo
    for (const tarea of tareas) {

        const li = document.createElement("li");

        li.textContent = `${tarea.titulo} (${tarea.prioridad})`;

        li.classList.add("task-card");

        // console.log(tarea.estado);

        if (tarea.estado === "completada") {
            li.classList.add("hecha");
        }

        // 3. Agregar la tarea al HTML
        lista.append(li);
    }
}


renderTareas();
