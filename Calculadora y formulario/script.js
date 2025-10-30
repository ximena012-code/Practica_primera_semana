const display = document.getElementById("display");

// Arrow functions (funciones flecha)
const añadir = (valor) => display.value += valor;
const limpiarDisplay = () => display.value = "";
const eliminarUltimo = () => display.value = display.value.slice(0, -1);

const calcular = () => {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
};

const form = document.getElementById("registroForm");
const resultado = document.getElementById("resultado");

// Evento del DOM
form.addEventListener("submit", (e) => {
  e.preventDefault(); // Sirve para evitar recargar la pagina 

  // Destructuracion de los valores del formulario
  const { nombre, correo, edad, password } = {
    nombre: form.nombre.value.trim(),
    correo: form.correo.value.trim(),
    edad: form.edad.value,
    password: form.password.value,
  };

  // Validaciones 
  if (!nombre || !correo || !edad || !password) {
    resultado.textContent = "Por favor completa todos los campos.";
    resultado.style.color = "red";
    return;
  }

  if (edad < 18) {
    resultado.textContent = "Debes ser mayor de edad.";
    resultado.style.color = "red";
    return;
  }

  // Objeto con los datos
  const datosUsuario = { nombre, correo, edad, password };

  // Spread operator (crea una copia de el obejeto )
  const copiaDatos = { ...datosUsuario };

  //Rest operator (extraemos el resto de propiedades)
  const { password: _, ...datosSinPassword } = copiaDatos;

  resultado.innerHTML = `
    <p> Registro exitoso</p>
    <p><strong>Nombre:</strong> ${datosSinPassword.nombre}</p>
    <p><strong>Correo:</strong> ${datosSinPassword.correo}</p>
    <p><strong>Edad:</strong> ${datosSinPassword.edad}</p>
  `;

  resultado.style.color = "#243b55";
  form.reset();
});
