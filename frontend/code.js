
// Formularios
const eleccionInicio = document.querySelectorAll(".btnIniciar")

eleccionInicio.forEach(eleccion => {
    eleccion.addEventListener('click', () => {
        document.querySelector('.inicarSesion').classList.add('off')
        document.querySelector('.registrar').classList.add('off')
        const registroIniciar = eleccion.getAttribute('data-inicio');
        document.querySelector(registroIniciar).classList.remove('off')
    })
})

// ver contraseña
const inputPassword1 = document.querySelector('#inputPassword1');
const inputPassword2 = document.querySelector('#inputPassword2');
const btnVerRegistro = document.querySelector('#btnVerResgistro');

btnVerRegistro.addEventListener('mousedown', () => {
    inputPassword1.type = 'text'
    inputPassword2.type = 'text'
});
btnVerRegistro.addEventListener('mouseup', () => {
    inputPassword1.type = 'password'
    inputPassword2.type = 'password'
});

// Registro de usuarios
const formulario = document.querySelector('.inputInicio')
const inputCorreo = document.querySelector('#inputCorreo');
const inputNombre = document.querySelector('#inputNombre');

const btnRegistrar = document.querySelector('#btnRegistrar');

btnRegistrar.addEventListener('click', async () => {
    const correo = inputCorreo.value;
    const nombre = inputNombre.value;
    const password1 = inputPassword1.value;
    const password2 = inputPassword2.value;

    if (password1 !== password2) {
        alert('Las contraseñas no coinsiden. Por favor, vuelva a digiatar las contraseñas');
        inputPassword1.value = ''
        inputPassword2.value = ''
        return;
    }

    const datosUsuario = {
        correo: correo,
        nombre: nombre,
        contrasena: password1
    }

    try {
        const respuesta = await fetch('http://localhost:3000/registro', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datosUsuario)
        });

        const resultado = await respuesta.json();

        if (respuesta.ok) {
            alert('Usuario resgistrado exitosamente');
            inputPassword1.value = ''
            inputPassword2.value = ''
            inputCorreo.value = ''
            inputNombre.value = ''
        } else {
            alert(resultado.error || 'Ocurrio un error en el registro');
        }
    } catch (error) {
        console.error('Error en la conexion con el server', error);
    }

})

// Inicio de seccion
const inicioInputCorreo = document.querySelector('#InicioSeccionCorreo');
const password = document.querySelector('#inputPassword');
const btnIniciarSesion = document.querySelector('#btnIniciarSesion');

btnIniciarSesion.addEventListener('click', async () => {
    const datos = {
        correo: inicioInputCorreo.value,
        contrasena: password.value
    }
    try {
        const respuesta = await fetch('http://localhost:3000/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
        });
        const resultado = await respuesta.json();
        if (respuesta.ok) {
            alert('Logueado exitoso');
            console.log('usuarios autenticado: ', resultado);
        } else {
            alert(resultado.error || 'credenciales incorrectas')
        }
    } catch (error) {
        console.error('Error de conexion: ', error)
    }
});