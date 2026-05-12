// -- VALIDADOR USUARIO --

const validarUsuario = () => {
    let nombreInput = document.getElementById("nombre-usuario");
    let nombreError = document.getElementById("error-nombre-usuario");
    let emailInput = document.getElementById("email-usuario");
    let emailError = document.getElementById("error-email");
    let telefonoInput = document.getElementById("telefono-usuario");
    let telefonoError = document.getElementById("error-numero");
    let redSocialInput = document.getElementById("red-social");
    let redSocialSelect = document.getElementById("red-social-select");
    let redSocialError = document.getElementById("error-red-social");
    let tipoUsuarioSelect = document.getElementById("tipo-usuario-select");
    let tipoUsuarioError = document.getElementById("error-tipo-usuario");

    let nombreErrorBool = false;
    let emailErrorBool = false;
    let telefonoErrorBool = false;
    let redSocialErrorBool = false;
    let tipoUsuarioErrorBool = false;

  if (nombreInput.value.trim().length < 3) { // Acepta nombres de al menos 3 caracteres
    nombreError.classList.add("visible");
    nombreErrorBool = true;
  } else {
    nombreError.classList.remove("visible");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Expresión regular para validar formato de correo electrónico
  if (!emailRegex.test(emailInput.value.trim())) {
    emailError.classList.add("visible");
    emailErrorBool = true;
  } else {
    emailError.classList.remove("visible");
  }

  const phoneRegex = /^\d{7,15}$/; // Solo dígitos, entre 7 y 15 caracteres
  if (!phoneRegex.test(telefonoInput.value.trim())) {
    telefonoError.classList.add("visible");
    telefonoErrorBool= true;
  } else {
    telefonoError.classList.remove("visible");
  }

  if (redSocialSelect.value === "" || redSocialInput.value.trim() === "") {
    redSocialError.classList.add("visible");
    redSocialErrorBool = true;
  } else {
    redSocialError.classList.remove("visible");
  }
  
  if (tipoUsuarioSelect.value === "") {
    tipoUsuarioError.classList.add("visible");
    tipoUsuarioErrorBool = true;
  } else {
    tipoUsuarioError.classList.remove("visible");
  }

  return !nombreErrorBool && !emailErrorBool && !telefonoErrorBool && !redSocialErrorBool && !tipoUsuarioErrorBool;
}

// -- VALIDADOR ACTIVIDAD --
const validarActividad = (num) => {
    let nameInput = document.getElementById("nombre-actividad-" + num);
    if (nameInput.value.trim() == '') { return true; } // Si no existe el campo, se asume que no hay actividad que validar
    let nameError = document.getElementById("error-nombre-" + num);
    let typeInput = document.getElementById("tipo-actividad-" + num);
    let typeError = document.getElementById("error-tipo-" + num);
    let dayInput = document.getElementById("dia-actividad-" + num);
    let dayError = document.getElementById("error-dia-" + num);
    let startTimeInput = document.getElementById("hora-inicio-" + num);
    let startTimeError = document.getElementById("error-hora-" + num);
    let durationInput = document.getElementById("duracion-actividad-" + num);
    let durationError = document.getElementById("error-duracion-" + num);
    let descriptionInput = document.getElementById("descripcion-actividad-" + num);
    let descriptionError = document.getElementById("error-descripcion-" + num);
    let imageInput = document.getElementById("imagen-actividad-" + num + "-1");
    let imageError = document.getElementById("error-imagen-" + num);

    
    let errorName = false;
    let errorType = false;
    let errorDay = false;
    let errorStartTime = false;
    let errorDuration = false;
    let errorDescription = false;
    let errorImage = false;


  if (nameInput.value.trim().length < 3) { // Nombre tiene al menos 3 caracteres
    nameError.classList.add("visible");  
    errorName = true;
  } else {
    nameError.classList.remove("visible"); 
  }

  if (typeInput.value === "") { // Validar que se haya seleccionado un tipo de actividad
    typeError.classList.add("visible");
    errorType = true;
  } else {
    typeError.classList.remove("visible");
  }
  
  if (dayInput.value === "") { // Validar que se haya seleccionado un día
    dayError.classList.add("visible");
    errorDay = true;
  } else {
    dayError.classList.remove("visible");
  }

  if (!/^([01]\d|2[0-3]):([0-5]\d)$/.test(startTimeInput.value.trim())) { // Validar formato de hora HH:MM
    startTimeError.classList.add("visible");
    errorStartTime = true;
  } else {
    startTimeError.classList.remove("visible");
  }

  if (!/^([01]?\d|2[0-3]):([0-5]\d)$/.test(durationInput.value.trim())) { // Validar formato de duración HH:MM
    durationError.classList.add("visible");
    errorDuration = true;
  } else {
    durationError.classList.remove("visible");
  }

  if (descriptionInput.value.trim().length < 10) { // Descripción tiene al menos 10 caracteres
    descriptionError.classList.add("visible");
    errorDescription = true;
  } else {
    descriptionError.classList.remove("visible");
  }

  if (imageInput.files.length === 0) { // Validar que se haya seleccionado una imagen
    imageError.classList.add("visible");
    errorImage = true;
  } else {
    imageError.classList.remove("visible");
  }


  let isValid = !errorName && !errorType && !errorDay && !errorDescription && !errorImage && !errorDuration && !errorStartTime;

  return isValid; 
};

const ingresoExitoso = (event) => {
    event.preventDefault();
    const usuarioValido = validarUsuario();
    for (let i = 1; i <= 3; i++) {
      if (!validarActividad(i)) {
        alert("Por favor, corrige los errores en el formulario de actividad " + i + " antes de enviar.");
        return; // Detener el proceso si alguna actividad no es válida
      }
    }

    if (usuarioValido) {
      alert("¡Registro exitoso!");
      event.target.submit(); // Enviar el formulario si todo es válido
    } 
    else {
      alert("Por favor, corrige los errores en el formulario antes de enviar.");
    }
  }; 

// Evento de enviar el formulario
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-total");
    if (form) form.addEventListener("submit", ingresoExitoso);
    });
