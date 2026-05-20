
  
  const aficiones = [];

  function agregarAficion() {
    const input = document.getElementById('hobby-input');
    const valor = input.value.trim();

    if (valor.length === 0) {
      mostrarError('hobbies', 'Escribe una afición antes de agregar.');
      return;
    }

  
    const yaExiste = aficiones.some(function(a) {
      return a.toLowerCase() === valor.toLowerCase();
    });

    if (yaExiste) {
      mostrarError('hobbies', 'Esa afición ya fue ingresada.');
      return;
    }

    aficiones.push(valor);
    renderizarAficiones();
    limpiarError('hobbies');
    input.value = '';
    input.focus();
  }

  function eliminarAficion(indice) {
    aficiones.splice(indice, 1);
    renderizarAficiones();
  }

  function renderizarAficiones() {
    const lista = document.getElementById('hobby-list');
    lista.innerHTML = '';
    for (let i = 0; i < aficiones.length; i++) {
      const tag = document.createElement('span');
      tag.className = 'hobby-tag';
      tag.innerHTML =
        aficiones[i] +
        '<button type="button" title="Eliminar" onclick="eliminarAficion(' + i + ')">×</button>';
      lista.appendChild(tag);
    }
  }

  
  document.getElementById('hobby-input').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') { e.preventDefault(); agregarAficion(); }
  });


  function mostrarError(campo, mensaje) {
    const el = document.getElementById('err-' + campo);
    const input = document.getElementById(campo);
    if (el) {
      el.textContent = mensaje;
      el.classList.add('visible');
    }
    if (input) input.classList.add('error');
  }

  function limpiarError(campo) {
    const el = document.getElementById('err-' + campo);
    const input = document.getElementById(campo);
    if (el) {
      el.textContent = '';
      el.classList.remove('visible');
    }
    if (input) { input.classList.remove('error'); }
  }

  function limpiarTodosLosErrores() {
    const campos = ['username','password','confirm','direccion','comuna','telefono','web','hobbies'];
    for (let i = 0; i < campos.length; i++) { limpiarError(campos[i]); }
  }

  

  
  function soloLetrasYDigitos(str) {
    const validos = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    for (let i = 0; i < str.length; i++) {
      if (validos.indexOf(str[i]) === -1) return false;
    }
    return true;
  }

  
  function validarFormatoUsername(str) {
    if (str.length === 0) return false;

  
    const letras = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (letras.indexOf(str[0]) === -1) return false;

    
    const digitos = '0123456789';
    let i = str.length - 1;
    while (i > 0 && digitos.indexOf(str[i]) !== -1) { i--; }

  
    for (let j = 1; j <= i; j++) {
      if (letras.indexOf(str[j]) === -1) return false;
    }
    return true;
  }

  function tieneLetra(str) {
    const letras = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (let i = 0; i < str.length; i++) {
      if (letras.indexOf(str[i]) !== -1) return true;
    }
    return false;
  }

  function tieneDigito(str) {
    const digitos = '0123456789';
    for (let i = 0; i < str.length; i++) {
      if (digitos.indexOf(str[i]) !== -1) return true;
    }
    return false;
  }

  
  function validarURL(url) {
    if (url.length === 0) return true; 

    let resto = '';
    if (url.indexOf('https://') === 0) {
      resto = url.slice(8);
    } else if (url.indexOf('http://') === 0) {
      resto = url.slice(7);
    } else {
      return false;
    }

    if (resto.length === 0) return false;

    
    const puntoPosicion = resto.indexOf('.');
    if (puntoPosicion < 1) return false;

    
    if (resto[resto.length - 1] === '.') return false;

    
    if (resto.indexOf(' ') !== -1) return false;

    return true;
  }

  
  function validarTelefono(tel) {
    if (tel.length === 0) return false;

    
    let limpio = '';
    for (let i = 0; i < tel.length; i++) {
      const c = tel[i];
      if (c !== ' ' && c !== '-') limpio += c;
    }

  
    const digitos = '0123456789';

    
    if (limpio[0] === '+') {
      if (limpio.slice(0, 3) !== '+56') return false;
      limpio = limpio.slice(3);
    }

  
    for (let i = 0; i < limpio.length; i++) {
      if (digitos.indexOf(limpio[i]) === -1) return false;
    }

    
    if (limpio.length < 8 || limpio.length > 9) return false;

    return true;
  }


  function validarFormulario() {
    limpiarTodosLosErrores();
    let valido = true;

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const confirm  = document.getElementById('confirm').value;
    const direccion = document.getElementById('direccion').value.trim();
    const comuna   = document.getElementById('comuna').value;
    const telefono = document.getElementById('telefono').value.trim();
    const web      = document.getElementById('web').value.trim();

    
    if (username.length === 0) {
      mostrarError('username', 'El nombre de usuario es obligatorio.');
      valido = false;
    } else if (!soloLetrasYDigitos(username)) {
      mostrarError('username', 'Solo se permiten letras (sin acentos) y dígitos, sin símbolos.');
      valido = false;
    } else if (username.length < 5 || username.length > 10) {
      mostrarError('username', 'Debe tener entre 5 y 10 caracteres.');
      valido = false;
    } else if (!validarFormatoUsername(username)) {
      mostrarError('username', 'Debe comenzar con letra; los dígitos solo pueden ir al final.');
      valido = false;
    }

    
    if (password.length === 0) {
      mostrarError('password', 'La contraseña es obligatoria.');
      valido = false;
    } else if (password.length < 3 || password.length > 6) {
      mostrarError('password', 'Debe tener entre 3 y 6 caracteres.');
      valido = false;
    } else if (!tieneLetra(password)) {
      mostrarError('password', 'Debe contener al menos una letra.');
      valido = false;
    } else if (!tieneDigito(password)) {
      mostrarError('password', 'Debe contener al menos un dígito.');
      valido = false;
    } else if (username.length > 0 && password.toLowerCase().indexOf(username.toLowerCase()) !== -1) {
      mostrarError('password', 'La contraseña no puede contener el nombre de usuario.');
      valido = false;
    }

    
    if (confirm.length === 0) {
      mostrarError('confirm', 'Debes confirmar la contraseña.');
      valido = false;
    } else if (confirm !== password) {
      mostrarError('confirm', 'Las contraseñas no coinciden.');
      valido = false;
    }

    // ── Dirección ──
    if (direccion.length === 0) {
      mostrarError('direccion', 'La dirección es obligatoria.');
      valido = false;
    }

  
    if (comuna === '') {
      mostrarError('comuna', 'Debes seleccionar una comuna.');
      valido = false;
    }

    
    if (telefono.length === 0) {
      mostrarError('telefono', 'El número de teléfono es obligatorio.');
      valido = false;
    } else if (!validarTelefono(telefono)) {
      mostrarError('telefono', 'Formato inválido. Ej.: +56 9 1234 5678 o 912345678.');
      valido = false;
    }

    
    if (web.length > 0 && !validarURL(web)) {
      mostrarError('web', 'URL inválida. Debe comenzar con http:// o https://');
      valido = false;
    }

    
    if (aficiones.length < 2) {
      mostrarError('hobbies', 'Debes ingresar al menos 2 aficiones.');
      valido = false;
    }

  
    if (valido) {
      const usuario = {
        username: username,
        password: password,
        direccion: direccion,
        comuna: comuna,
        telefono: telefono,
        web: web,
        aficiones: aficiones.slice()
      };
      console.log('Usuario registrado:', usuario);
      document.getElementById('success-banner').style.display = 'block';
      document.getElementById('success-banner').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    return valido;
  }

