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
const validarform = () => {
    let nameInput = document.getElementById("nombre-actividad");
    let nameError = document.getElementById("error-nombre");
    let typeInput = document.getElementById("tipo-actividad");
    let typeError = document.getElementById("error-tipo");
    let dayInput = document.getElementById("dia-actividad");
    let startTimeInput = document.getElementById("hora-inicio");
    let endTimeInput = document.getElementById("hora-final");
    let dayError = document.getElementById("error-dia");
    let descriptionInput = document.getElementById("descripcion-actividad");
    let descriptionError = document.getElementById("error-descripcion");
    let imageInput = document.getElementById("imagen-actividad");
    let imageError = document.getElementById("error-imagen");
    let linkInput = document.getElementById("link-actividad");
    let linkError = document.getElementById("error-link");

    let errorName = false;
    let errorType = false;
    let errorDay = false;
    let errorDescription = false;
    let errorImage = false;
    let errorLink = false;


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
  
  if (dayInput.value === "" || startTimeInput.value === "" || endTimeInput.value === "" || startTimeInput.value >= endTimeInput.value) { // Validar que se haya seleccionado un día y que las horas sean válidas
    dayError.classList.add("visible");
    errorDay = true;
  } else {
    dayError.classList.remove("visible");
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

  if (linkInput.value.trim() === "") { // Validar que se haya ingresado un link
    linkError.classList.add("visible");
    errorLink = true;
  } else {
    linkError.classList.remove("visible");
  }

  let isValid = !errorName && !errorType && !errorDay && !errorDescription && !errorImage && !errorLink;

  return isValid; 
};

const ingresoExitoso = (event) => {
    event.preventDefault();

    const actividadValida = validarform();
    const usuarioValido = validarUsuario();

    if (actividadValida && usuarioValido) {
      alert("Actividad ingresada exitosamente!");
      // Limpiar campos del formulario de actividad
      document.getElementById("nombre-actividad").value = "";
      document.getElementById("tipo-actividad").value = "";
      document.getElementById("dia-actividad").value = "";
      document.getElementById("hora-inicio").value = "";
      document.getElementById("hora-final").value = "";
      document.getElementById("descripcion-actividad").value = "";
      document.getElementById("imagen-actividad").value = "";
      document.getElementById("link-actividad").value = "";
      
      // Limpiar campos del formulario de usuario
      document.getElementById("nombre-usuario").value = "";
      document.getElementById("email-usuario").value = "";
      document.getElementById("telefono-usuario").value = "";
      document.getElementById("red-social").value = "";
      document.getElementById("red-social-select").value = "";
      document.getElementById("tipo-usuario-select").value = "";
    } 
    else {
      alert("Por favor, corrige los errores en el formulario antes de enviar.");
    }
  }; 

// Evento de enviar el formulario
const form = document.getElementById("form-actividad");
form.addEventListener("submit", ingresoExitoso);
