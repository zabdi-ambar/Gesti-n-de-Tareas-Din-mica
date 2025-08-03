function obtenerTareas() {
  return JSON.parse(localStorage.getItem("tareas")) || [];
}

function guardarTareas(tareas) {
  localStorage.setItem("tareas", JSON.stringify(tareas));
}

function mostrarMensaje(texto, tipo = "error") {
  const mensaje = document.getElementById("mensaje");
  mensaje.textContent = texto;
  mensaje.className = tipo;
}

function limpiarFormulario() {
  document.getElementById("titulo").value = "";
  document.getElementById("descripcion").value = "";
  document.getElementById("fecha").value = "";
}

function actualizarTabla() {
  const tareas = obtenerTareas();
  const tbody = document.querySelector("#tablaTareas tbody");
  tbody.innerHTML = "";

  tareas.forEach((tarea) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${tarea.titulo}</td>
      <td>${tarea.descripcion}</td>
      <td>${tarea.fecha}</td>
    `;
    tbody.appendChild(fila);
  });
}

function agregarTarea() {
  try {
    const titulo = document.getElementById("titulo").value.trim();
    const descripcion = document.getElementById("descripcion").value.trim();
    const fecha = document.getElementById("fecha").value;

    if (!titulo || !descripcion || !fecha) {
      throw new Error("Todos los campos son obligatorios.");
    }

    const tareas = obtenerTareas();
    if (tareas.some((t) => t.titulo === titulo)) {
      throw new Error("Ya existe una tarea con ese título.");
    }

    tareas.push({ titulo, descripcion, fecha });
    guardarTareas(tareas);
    actualizarTabla();
    limpiarFormulario();
    mostrarMensaje("Tarea agregada exitosamente.", "success");
  } catch (error) {
    mostrarMensaje(error.message, "error");
  }
}

function buscarTarea() {
  try {
    const titulo = document.getElementById("titulo").value.trim();
    if (!titulo) throw new Error("Ingresa el título de la tarea a buscar.");

    const tareas = obtenerTareas();
    const tarea = tareas.find((t) => t.titulo === titulo);

    if (!tarea) throw new Error("Tarea no encontrada.");

    document.getElementById("descripcion").value = tarea.descripcion;
    document.getElementById("fecha").value = tarea.fecha;
    mostrarMensaje("Tarea encontrada.", "success");
  } catch (error) {
    mostrarMensaje(error.message, "error");
  }
}

function eliminarTarea() {
  try {
    const titulo = document.getElementById("titulo").value.trim();
    if (!titulo) throw new Error("Ingresa el título de la tarea a eliminar.");

    let tareas = obtenerTareas();
    const indice = tareas.findIndex((t) => t.titulo === titulo);
    if (indice === -1) throw new Error("No se encontró la tarea.");

    tareas.splice(indice, 1);
    guardarTareas(tareas);
    actualizarTabla();
    limpiarFormulario();
    mostrarMensaje("Tarea eliminada correctamente.", "success");
  } catch (error) {
    mostrarMensaje(error.message, "error");
  }
}

// Mostrar tareas al cargar la página
document.addEventListener("DOMContentLoaded", actualizarTabla);
