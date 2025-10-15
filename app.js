// Formatea la cédula mientras el usuario escribe
function formatearCedula(input) {
  let valor = input.value.replace(/\D/g, ""); // elimina todo lo que no sea número
  if (valor.length > 3 && valor.length <= 10)
    input.value = valor.replace(/^(\d{3})(\d+)/, "$1-$2");
  else if (valor.length > 10)
    input.value = valor.replace(/^(\d{3})(\d{7})(\d{1}).*/, "$1-$2-$3");
  else
    input.value = valor;
}

// Valida la cédula con el algoritmo de Luhn 
function validarCedula() {
  let cedula = document.getElementById("cedula").value.trim();
  let resultado = document.getElementById("resultado");

  // Eliminar guiones
  cedula = cedula.replace(/-/g, "");

  // Validar que tenga 11 dígitos numéricos
  if (!/^\d{11}$/.test(cedula)) {
    resultado.textContent = " La cédula debe tener 11 dígitos numéricos.";
    resultado.className = "incorrecta";
    return;
  }

  let digitos = cedula.split("").map(Number);
  let verificador = digitos.pop(); // último dígito
  let suma = 0;

  // Aplicar algoritmo (Luhn)
  for (let i = 0; i < digitos.length; i++) {
    let multiplicador = (i % 2 === 0) ? 1 : 2;
    let producto = digitos[i] * multiplicador;
    if (producto > 9) producto = Math.floor(producto / 10) + (producto % 10);
    suma += producto;
  }

  let digitoEsperado = (10 - (suma % 10)) % 10;

  if (digitoEsperado === verificador) {
    resultado.textContent = " ¡CÉDULA ES CORRECTA!";
    resultado.className = "correcta";
  } else {
    resultado.textContent = "CÉDULA ES INCORRECTA.";
    resultado.className = "incorrecta";
  }
}