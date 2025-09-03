// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// Creamos un arreglo para guardar los amigos
let amigos = [];

// Función para agregar un amigo a la lista
function agregarAmigo() {
  const input = document.getElementById("amigo");
  const nombre = input.value.trim();

  // Validar que no esté vacío
  if (nombre === "") {
    alert("Por favor escribe un nombre.");
    return;
  }

  // Agregar al arreglo
  amigos.push(nombre);

  // Actualizar la lista en el HTML
  mostrarLista();

  // Limpiar el input
  input.value = "";
}

// Función para mostrar la lista en el HTML
function mostrarLista() {
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = ""; // Limpiamos la lista antes de volver a renderizar

  amigos.forEach((amigo) => {
    const li = document.createElement("li");
    li.textContent = amigo;
    lista.appendChild(li);
  });
}

// Función para sortear un amigo secreto
function sortearAmigo() {
  if (amigos.length === 0) {
    alert("Agrega al menos un nombre para sortear.");
    return;
  }

  // Elegir un nombre aleatorio
  const indice = Math.floor(Math.random() * amigos.length);
  const elegido = amigos[indice];

  // Mostrar resultado
  const resultado = document.getElementById("resultado");
  resultado.innerHTML = `<li>🎉 El amigo secreto es: <strong>${elegido}</strong></li>`;
}
