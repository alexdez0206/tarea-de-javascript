
const gamesContainer = document.getElementById('games-container');
const reloadBtn = document.getElementById('reloadPage');
const addBtn = document.getElementById('addGame');
const removeBtn = document.getElementById('removeGame');
const newGameInput = document.getElementById('newGameName');

// Función para mostrar/ocultar info de un juego
function toggleInfo(e) {
    try {
        const game = e.currentTarget; // El div de juego
        const info = game.querySelector('.info');
        if (info.style.display === 'block') {
            info.style.display = 'none';
            game.style.backgroundColor = '#222';
        } else {
            info.style.display = 'block';
            game.style.backgroundColor = '#555';
        }
    } catch (error) {
        alert("Ocurrió un error al mostrar la información.");
    }
}

// Añadir evento a todos los juegos existentes
document.querySelectorAll('.game').forEach(game => {
    game.addEventListener('click', toggleInfo);
});

// Recargar página
reloadBtn.addEventListener('click', () => location.reload());

// Agregar nuevo juego
addBtn.addEventListener('click', () => {
    const name = newGameInput.value.trim();
    if (name === "") {
        alert("Ingrese un nombre válido.");
        return;
    }
    const newDiv = document.createElement('div');
    newDiv.className = 'game';
    newDiv.innerHTML = `<h2>${name}</h2><p class="info">Información pendiente.</p>`;
    newDiv.addEventListener('click', toggleInfo);
    gamesContainer.appendChild(newDiv);
    newGameInput.value = "";
});

// Eliminar último juego
removeBtn.addEventListener('click', () => {
    const lastGame = gamesContainer.lastElementChild;
    if (lastGame) lastGame.remove();
});
