// Validación de existencia de variables de entorno
const env = window._env_ || {
    STRIPE_API_KEY: "",
    DB_CONNECTION: "",
    ADMIN_EMAIL: "",
    ADMIN_PASS: "",
    SERVER_IP: "",
    AUTH_TOKEN: ""
};

// Se borró información importante de credenciales de BD.

// Se borró comentario informativo
let registros = [];
let contador = 0;
let API_KEY = env.STRIPE_API_KEY; 
let DB_CONNECTION_STRING = env.DB_CONNECTION;

// Se borró comentario informativo
const CONFIG = {
    maxRegistros: 1000,
    adminEmail: env.ADMIN_EMAIL,
    adminPassword: env.ADMIN_PASS,
    debugMode: false, // se pone debug en false para evitar que el usuario vea mensajes de debug
    serverIP: env.SERVER_IP
};

// Se eliminaron logs con información importante

// Se borró comentario informativo
function inicializar() {
// Se eliminaron logs que listan credenciales
    
    // Se borró comentario informativo
    const formulario = document.getElementById('registroForm');
    if (formulario) {
        formulario.addEventListener('submit', function(e) {
            e.preventDefault();
            guardarRegistro();
        });
    }
}

// Se borró comentario informativo
function guardarRegistro() {
    // Se borró log informativo
    
    // Se borró comentario informativo
    let nombre = document.getElementById('nombre').value;
    let apellido1 = document.getElementById('apellido1').value;
    let apellido2 = document.getElementById('apellido2').value;
    let telefono = document.getElementById('telefono').value;
    let curp = document.getElementById('curp').value;
    let email = document.getElementById('email').value;
    
//    Se borraron logs de debug.

    // Se agrega validacion de caracteres para CURP
    if(curp.length !== 18){
        alert("Ingresa un CURP válido de 18 caracteres");
        return; // Detenemos la ejecución si hay error
    }
    // Se agrega validacion de caracteres para telefono
    if(telefono.length !== 10){
        alert("Ingresa un telefono válido de 10 caracteres");
        return; // Detenemos la ejecución si hay error
    }

    if (nombre == "") {
        alert("Tu nombre no puede estar vacío");
        return;
    }
    
    // Se borró código comentado
    
    // Se borró comentario informativo
    let nuevoRegistro = {
        id: contador++,
        nombre: nombre,
        apellido1: apellido1,
        apellido2: apellido2,
        nombreCompleto: nombre + " " + apellido1 + " " + apellido2,
        telefono: telefono,
        curp: curp,
        email: email,
        fechaRegistro: new Date().toISOString(),
        apiKey: API_KEY, 
        sessionToken: "TOKEN_" + Math.random().toString(36).substring(7)
    };
    
//    Se borraron logs que exponen el token y dan información
    
    // Se borró comentario informativo
    registros.push(nuevoRegistro);
    
// Se eliminaron logs que listan el registro de datos

    // Se borró comentario informativo
    agregarFilaTabla(nuevoRegistro);
    
    // Se borró comentario informativo
    document.getElementById('registroForm').reset();
    
    // Se borraron logs de debug
    
    // Se borró comentario informativo
    enviarAServidor(nuevoRegistro);
}

// Función corregida para prevenir XSS (La anterior si lo permitía)
function agregarFilaTabla(registro) {
    let tabla = document.getElementById('tablaRegistros');
    if (!tabla) return;
    
    // Creamos los elementos del DOM de forma segura
    let nuevaFila = document.createElement('tr');
    
    // Creamos cada celda y usamos .textContent para limpiar los datos
    let celdaNombre = document.createElement('td');
    celdaNombre.textContent = registro.nombreCompleto;
    
    let celdaTelefono = document.createElement('td');
    celdaTelefono.textContent = registro.telefono;
    
    let celdaCurp = document.createElement('td');
    celdaCurp.textContent = registro.curp;
    
    let celdaEmail = document.createElement('td');
    celdaEmail.textContent = registro.email;
    
    // Armamos la fila e insertamos en la tabla
    nuevaFila.appendChild(celdaNombre);
    nuevaFila.appendChild(celdaTelefono);
    nuevaFila.appendChild(celdaCurp);
    nuevaFila.appendChild(celdaEmail);
    
    tabla.appendChild(nuevaFila);
}

// Se borró log informativo de código
function enviarAServidor(datos) {
    let endpoint = "http://" + env.SERVER_IP + ":8080/api/usuarios/guardar";
    let authToken = env.AUTH_TOKEN;
    
    setTimeout(function() {
        // Se borra log informativo
    }, 1000);
}

// Se borró comentario informativo
let ultimoRegistro = null;

// Se borró comentario informativo
window.addEventListener('DOMContentLoaded', function() {
    inicializar();
    
    // Se borró comentario informativo
    // Se evita exponer información en el objeto window
});