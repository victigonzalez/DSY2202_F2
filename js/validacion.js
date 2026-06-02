/* ============================================
   LA TABERNA DEL DADO - Validación de Formulario
   Manipulación del DOM mediante JavaScript
   ============================================ */

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function () {

  // ========== REFERENCIAS A ELEMENTOS DEL DOM ==========
  const formulario = document.getElementById('formRegistro');
  const btnEnviar = document.getElementById('btnEnviar');
  const btnLimpiar = document.getElementById('btnLimpiar');

  // Campos del formulario
  const campos = {
    nombreCompleto: document.getElementById('nombreCompleto'),
    nombreUsuario: document.getElementById('nombreUsuario'),
    email: document.getElementById('email'),
    password: document.getElementById('password'),
    confirmarPassword: document.getElementById('confirmarPassword'),
    fechaNacimiento: document.getElementById('fechaNacimiento'),
    direccion: document.getElementById('direccion')
  };

  // Contenedor del mensaje de éxito/error general
  const mensajeGeneral = document.getElementById('mensajeGeneral');

  // ========== FUNCIONES DE MANIPULACIÓN DEL DOM ==========

  /**
   * Muestra un mensaje de error debajo del campo y cambia estilos dinámicamente.
   * Manipula clases CSS y propiedades HTML mediante JavaScript.
   */
  function mostrarError(campo, mensaje) {
    // Cambiar clases de Bootstrap dinámicamente
    campo.classList.remove('is-valid');
    campo.classList.add('is-invalid');

    // Buscar o crear el div de feedback
    let feedback = campo.parentElement.querySelector('.invalid-feedback');
    if (!feedback) {
      feedback = document.createElement('div');
      feedback.classList.add('invalid-feedback');
      campo.parentElement.appendChild(feedback);
    }
    // Manipular el contenido del DOM
    feedback.textContent = mensaje;
    feedback.style.display = 'block';

    // Manipular estilos CSS dinámicamente
    campo.style.borderColor = '#e94560';
    campo.style.boxShadow = '0 0 8px rgba(233, 69, 96, 0.3)';
  }

  /**
   * Muestra estado válido en el campo y limpia errores previos.
   */
  function mostrarExito(campo) {
    campo.classList.remove('is-invalid');
    campo.classList.add('is-valid');

    // Limpiar feedback de error
    let feedback = campo.parentElement.querySelector('.invalid-feedback');
    if (feedback) {
      feedback.style.display = 'none';
    }

    // Manipular estilos CSS dinámicamente
    campo.style.borderColor = '#2ecc71';
    campo.style.boxShadow = '0 0 8px rgba(46, 204, 113, 0.3)';
  }

  /**
   * Resetea el estado visual de un campo.
   */
  function resetearCampo(campo) {
    campo.classList.remove('is-valid', 'is-invalid');
    campo.style.borderColor = '';
    campo.style.boxShadow = '';

    let feedback = campo.parentElement.querySelector('.invalid-feedback');
    if (feedback) {
      feedback.style.display = 'none';
    }
  }

  // ========== FUNCIONES DE VALIDACIÓN ==========

  /**
   * Valida que un campo no esté vacío o nulo.
   */
  function validarRequerido(campo, nombreCampo) {
    const valor = campo.value.trim();
    if (valor === '' || valor === null) {
      mostrarError(campo, `El campo ${nombreCampo} es obligatorio.`);
      return false;
    }
    mostrarExito(campo);
    return true;
  }

  /**
   * Valida que el correo electrónico siga el formato correcto.
   * Usa una expresión regular para verificar el patrón de email.
   */
  function validarEmail(campo) {
    const valor = campo.value.trim();
    if (valor === '') {
      mostrarError(campo, 'El correo electrónico es obligatorio.');
      return false;
    }
    // Expresión regular para formato de email
    const regexEmail = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!regexEmail.test(valor)) {
      mostrarError(campo, 'Ingresa un correo electrónico válido (ej: usuario@dominio.cl).');
      return false;
    }
    mostrarExito(campo);
    return true;
  }

  /**
   * Valida la contraseña con los siguientes criterios:
   * - No vacía
   * - Entre 6 y 18 caracteres
   * - Al menos un número
   * - Al menos una letra mayúscula
   */
  function validarPassword(campo) {
    const valor = campo.value;

    if (valor === '') {
      mostrarError(campo, 'La contraseña es obligatoria.');
      return false;
    }
    if (valor.length < 6 || valor.length > 18) {
      mostrarError(campo, `La contraseña debe tener entre 6 y 18 caracteres (actualmente tiene ${valor.length}).`);
      return false;
    }
    // Regex: al menos una mayúscula
    if (!/[A-Z]/.test(valor)) {
      mostrarError(campo, 'La contraseña debe contener al menos una letra mayúscula.');
      return false;
    }
    // Regex: al menos un número
    if (!/[0-9]/.test(valor)) {
      mostrarError(campo, 'La contraseña debe contener al menos un número.');
      return false;
    }
    mostrarExito(campo);
    return true;
  }

  /**
   * Valida que las dos contraseñas sean iguales.
   */
  function validarConfirmarPassword(campoPassword, campoConfirmar) {
    const pass = campoPassword.value;
    const confirmar = campoConfirmar.value;

    if (confirmar === '') {
      mostrarError(campoConfirmar, 'Debes confirmar tu contraseña.');
      return false;
    }
    if (pass !== confirmar) {
      mostrarError(campoConfirmar, 'Las contraseñas no coinciden.');
      return false;
    }
    mostrarExito(campoConfirmar);
    return true;
  }

  /**
   * Valida la fecha de nacimiento.
   * La persona debe tener al menos 13 años para registrarse.
   */
  function validarFechaNacimiento(campo) {
    const valor = campo.value;

    if (valor === '') {
      mostrarError(campo, 'La fecha de nacimiento es obligatoria.');
      return false;
    }

    const fechaNac = new Date(valor);
    const hoy = new Date();

    // Calcular edad
    let edad = hoy.getFullYear() - fechaNac.getFullYear();
    const mesDiff = hoy.getMonth() - fechaNac.getMonth();
    const diaDiff = hoy.getDate() - fechaNac.getDate();

    // Ajustar si aún no ha cumplido años este año
    if (mesDiff < 0 || (mesDiff === 0 && diaDiff < 0)) {
      edad--;
    }

    if (edad < 13) {
      mostrarError(campo, 'Debes tener al menos 13 años para registrarte.');
      return false;
    }

    if (edad > 120) {
      mostrarError(campo, 'La fecha de nacimiento no es válida.');
      return false;
    }

    mostrarExito(campo);
    return true;
  }

  // ========== MANIPULACIÓN DINÁMICA: INDICADOR DE FORTALEZA ==========

  /**
   * Actualiza dinámicamente la barra de fortaleza de contraseña.
   * Manipula estilos CSS y contenido HTML mediante JavaScript.
   */
  function actualizarFortaleza(valor) {
    const barra = document.getElementById('barraFortaleza');
    const texto = document.getElementById('textoFortaleza');

    if (!barra || !texto) return;

    let fortaleza = 0;
    let mensaje = '';
    let color = '';

    if (valor.length >= 6) fortaleza++;
    if (valor.length >= 10) fortaleza++;
    if (/[A-Z]/.test(valor)) fortaleza++;
    if (/[0-9]/.test(valor)) fortaleza++;
    if (/[^A-Za-z0-9]/.test(valor)) fortaleza++;

    // Manipulación dinámica de estilos CSS según fortaleza
    switch (true) {
      case (fortaleza <= 1):
        mensaje = 'Muy débil';
        color = '#e94560';
        break;
      case (fortaleza <= 2):
        mensaje = 'Débil';
        color = '#ff6b81';
        break;
      case (fortaleza <= 3):
        mensaje = 'Aceptable';
        color = '#f5a623';
        break;
      case (fortaleza <= 4):
        mensaje = 'Fuerte';
        color = '#2ecc71';
        break;
      case (fortaleza >= 5):
        mensaje = 'Muy fuerte';
        color = '#27ae60';
        break;
    }

    // Manipulación directa de propiedades CSS del DOM
    const porcentaje = (fortaleza / 5) * 100;
    barra.style.width = porcentaje + '%';
    barra.style.backgroundColor = color;
    barra.style.transition = 'width 0.4s ease, background-color 0.4s ease';
    texto.textContent = valor.length > 0 ? mensaje : '';
    texto.style.color = color;
  }

  // ========== MANIPULACIÓN DINÁMICA: TOGGLE VISIBILIDAD PASSWORD ==========

  /**
   * Permite mostrar/ocultar la contraseña cambiando el atributo type del input.
   * Ejemplo de manipulación de propiedades HTML mediante JS.
   */
  const botonesToggle = document.querySelectorAll('.btn-toggle-password');
  botonesToggle.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const inputId = this.getAttribute('data-target');
      const input = document.getElementById(inputId);
      const icono = this.querySelector('span');

      // Manipular atributo HTML dinámicamente
      if (input.type === 'password') {
        input.setAttribute('type', 'text');
        icono.textContent = '🙈';
      } else {
        input.setAttribute('type', 'password');
        icono.textContent = '👁️';
      }
    });
  });

  // ========== EVENTOS EN TIEMPO REAL (VALIDACIÓN AL ESCRIBIR) ==========

  campos.nombreCompleto.addEventListener('input', function () {
    validarRequerido(this, 'Nombre completo');
  });

  campos.nombreUsuario.addEventListener('input', function () {
    const valor = this.value.trim();
    if (valor === '') {
      mostrarError(this, 'El nombre de usuario es obligatorio.');
    } else if (valor.length < 3) {
      mostrarError(this, 'El nombre de usuario debe tener al menos 3 caracteres.');
    } else if (/\s/.test(valor)) {
      mostrarError(this, 'El nombre de usuario no puede contener espacios.');
    } else {
      mostrarExito(this);
    }
  });

  campos.email.addEventListener('input', function () {
    validarEmail(this);
  });

  campos.password.addEventListener('input', function () {
    validarPassword(this);
    actualizarFortaleza(this.value);
    // Re-validar la confirmación si ya tiene contenido
    if (campos.confirmarPassword.value !== '') {
      validarConfirmarPassword(this, campos.confirmarPassword);
    }
  });

  campos.confirmarPassword.addEventListener('input', function () {
    validarConfirmarPassword(campos.password, this);
  });

  campos.fechaNacimiento.addEventListener('change', function () {
    validarFechaNacimiento(this);
  });

  // ========== EVENTO: ENVÍO DEL FORMULARIO ==========

  btnEnviar.addEventListener('click', function (e) {
    e.preventDefault();

    // Ejecutar todas las validaciones
    const resultados = [
      validarRequerido(campos.nombreCompleto, 'Nombre completo'),
      (function () {
        const valor = campos.nombreUsuario.value.trim();
        if (valor === '') {
          mostrarError(campos.nombreUsuario, 'El nombre de usuario es obligatorio.');
          return false;
        }
        if (valor.length < 3) {
          mostrarError(campos.nombreUsuario, 'El nombre de usuario debe tener al menos 3 caracteres.');
          return false;
        }
        mostrarExito(campos.nombreUsuario);
        return true;
      })(),
      validarEmail(campos.email),
      validarPassword(campos.password),
      validarConfirmarPassword(campos.password, campos.confirmarPassword),
      validarFechaNacimiento(campos.fechaNacimiento)
      // La dirección es opcional, no se valida como requerida
    ];

    const todoValido = resultados.every(function (resultado) {
      return resultado === true;
    });

    if (todoValido) {
      // Manipulación dinámica del DOM: mostrar mensaje de éxito
      mensajeGeneral.innerHTML = '';

      const alerta = document.createElement('div');
      alerta.className = 'alert alert-success alert-dismissible fade show';
      alerta.setAttribute('role', 'alert');
      alerta.style.backgroundColor = 'rgba(46, 204, 113, 0.15)';
      alerta.style.border = '1px solid #2ecc71';
      alerta.style.color = '#2ecc71';
      alerta.style.borderRadius = '12px';

      // Crear contenido del mensaje dinámicamente
      const icono = document.createElement('strong');
      icono.textContent = '✅ ¡Registro exitoso! ';

      const textoMensaje = document.createElement('span');
      textoMensaje.textContent = 'Bienvenido a La Taberna del Dado, ' + campos.nombreCompleto.value.trim() + '. Tu cuenta ha sido creada correctamente.';

      const btnCerrar = document.createElement('button');
      btnCerrar.type = 'button';
      btnCerrar.className = 'btn-close';
      btnCerrar.setAttribute('data-bs-dismiss', 'alert');
      btnCerrar.setAttribute('aria-label', 'Cerrar');

      alerta.appendChild(icono);
      alerta.appendChild(textoMensaje);
      alerta.appendChild(btnCerrar);
      mensajeGeneral.appendChild(alerta);

      // Scroll suave al mensaje
      mensajeGeneral.scrollIntoView({ behavior: 'smooth', block: 'center' });

      // Manipular dinámicamente el estilo del botón
      btnEnviar.style.backgroundColor = '#2ecc71';
      btnEnviar.textContent = '✅ Registrado';
      btnEnviar.disabled = true;

      // Restaurar botón después de 3 segundos
      setTimeout(function () {
        btnEnviar.style.backgroundColor = '';
        btnEnviar.textContent = 'Crear Cuenta';
        btnEnviar.disabled = false;
      }, 3000);

    } else {
      // Manipulación dinámica: mensaje de error general
      mensajeGeneral.innerHTML = '';

      const alerta = document.createElement('div');
      alerta.className = 'alert alert-danger alert-dismissible fade show';
      alerta.setAttribute('role', 'alert');
      alerta.style.backgroundColor = 'rgba(233, 69, 96, 0.15)';
      alerta.style.border = '1px solid #e94560';
      alerta.style.color = '#e94560';
      alerta.style.borderRadius = '12px';

      alerta.innerHTML = '<strong>⚠️ Error:</strong> Por favor corrige los campos marcados en rojo antes de continuar. <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>';

      mensajeGeneral.appendChild(alerta);
      mensajeGeneral.scrollIntoView({ behavior: 'smooth', block: 'center' });

      // Efecto shake en el formulario
      formulario.style.animation = 'shake 0.5s ease';
      setTimeout(function () {
        formulario.style.animation = '';
      }, 500);
    }
  });

  // ========== EVENTO: LIMPIAR FORMULARIO ==========

  btnLimpiar.addEventListener('click', function (e) {
    e.preventDefault();

    // Resetear todos los valores
    formulario.reset();

    // Resetear estados visuales de cada campo mediante JS
    Object.values(campos).forEach(function (campo) {
      resetearCampo(campo);
    });

    // Limpiar barra de fortaleza
    const barra = document.getElementById('barraFortaleza');
    const texto = document.getElementById('textoFortaleza');
    if (barra) {
      barra.style.width = '0%';
    }
    if (texto) {
      texto.textContent = '';
    }

    // Limpiar mensaje general
    mensajeGeneral.innerHTML = '';

    // Restaurar botón de enviar
    btnEnviar.style.backgroundColor = '';
    btnEnviar.textContent = 'Crear Cuenta';
    btnEnviar.disabled = false;
  });

});
