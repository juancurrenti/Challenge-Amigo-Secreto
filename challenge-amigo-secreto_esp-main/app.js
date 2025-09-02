let amigos = [];

function agregarAmigo() {
    let nombreInput = document.getElementById('amigo');
    let nombre = nombreInput.value.trim();

    if (nombre === '') {
        alert("Por favor, insertá un nombre.");
        return;
    }

    if (/\d/.test(nombre)) {
        alert("El nombre no puede contener números. Por favor, ingresá un nombre válido.");
        nombreInput.value = '';
        return;
    }

    if (amigos.includes(nombre)) {
        alert("Este nombre ya ha sido agregado. Por favor, insertá un nombre diferente.");
        nombreInput.value = '';
        return;
    }

    amigos.push(nombre);
    actualizarLista();
    nombreInput.value = '';
    nombreInput.focus();
}

function actualizarLista() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = ''; 

    for (let i = 0; i < amigos.length; i++) {
        let item = document.createElement('li');
        item.textContent = amigos[i];
        lista.appendChild(item);
    }
}

function sortearAmigo() {
    if (amigos.length < 2) {
        alert("Debés agregar al menos dos amigos para poder sortear.");
        return;
    }

    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[indiceAleatorio];

    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `<li>¡El amigo secreto es: <strong>${amigoSorteado}</strong>! 🎉</li>`;
}

function reiniciar() {
    amigos = [];
    document.getElementById('listaAmigos').innerHTML = '';
    document.getElementById('resultado').innerHTML = '';
    document.getElementById('amigo').focus();
    console.log("Juego reiniciado.");
}