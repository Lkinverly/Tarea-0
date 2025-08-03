function mostrarDatos() {
  const nombres = document.getElementById('nombres').value;
  const apellidos = document.getElementById('apellidos').value;
  const telefono = document.getElementById('telefono').value;
  const correo = document.getElementById('correo').value;
  const fecha = document.getElementById('fecha').value;
  const mensaje = document.getElementById('mensaje').value;

  alert(`Datos ingresados:\n\nNombres: ${nombres}\nApellidos: ${apellidos}\nTeléfono: ${telefono}\nCorreo: ${correo}\nFecha de nacimiento: ${fecha}\nMensaje: ${mensaje}`);
}
