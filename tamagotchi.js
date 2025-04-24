
const API = 'http://localhost/hydro_dashboard/get_latest_readings.php';

// Mapea estados a archivos
const estados = {
  'Feliz': 'plantita_happy.jpg',
  'Sediento': 'plantita_thirsty.jpg',
  'Mareado': 'plantita_dizzy.jpg',
  'Acalorado': 'plantita_hot.jpg',
  'Congelado': 'plantita_cold.jpg'
};

function fetchData() {
  fetch(API)
    .then(res => res.json())
    .then(data => {
      const { ph, nivel, temp } = data;
      document.getElementById('ph').textContent = ph;
      document.getElementById('nivel').textContent = nivel;
      document.getElementById('temp').textContent = temp;
      // Determinar estado
      let estado;
      if (nivel < 50) estado = 'Sediento';
      else if (ph < 5.5 || ph > 6.5) estado = 'Mareado';
      else if (temp > 26) estado = 'Acalorado';
      else if (temp < 20) estado = 'Congelado';
      else estado = 'Feliz';
      // Actualizar avatar
      document.getElementById('avatar').src = `Assets/${estados[estado]}`;
    })
    .catch(err => console.error(err));
}

function cargarTienda() {
  fetch('get_tienda.php')
    .then(res => res.json())
    .then(items => {
      const contenedor = document.getElementById('tienda');
      contenedor.innerHTML = '';
      items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'col-md-4 mb-4';
        card.innerHTML = `
          <div class="card h-100 shadow-sm">
            <img src="Assets/${item.imagen}" class="card-img-top" alt="${item.nombre}">
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">${item.nombre}</h5>
              <p class="card-text">${item.descripcion}</p>
              <div class="mt-auto">
                <button class="btn btn-success w-100" onclick="comprar(${item.id})">
                  Comprar por ${item.precio} 🪙
                </button>
              </div>
            </div>
          </div>
        `;
        contenedor.appendChild(card);
      });
    });
}


function comprar(id) {
  alert("Compraste el ítem con ID: " + id + " (en desarrollo)");
}

// Cargar al inicio
cargarTienda();

setInterval(fetchData, 5000);
fetchData();