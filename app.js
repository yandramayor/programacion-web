const CLAVE_CARRITO = 'carritoVelas';

const productos = [
  {
    id: 'vela-lavanda',
    nombre: 'Brisa de Lavanda',
    aroma: 'Lavanda y flores blancas',
    color: 'Lavanda suave',
    precio: 5200,
    imagen: 'imagenes/vela-lavanda.jpg',
  },
  {
    id: 'vela-vainilla',
    nombre: 'Vainilla Dorada',
    aroma: 'Vainilla y caramelo',
    color: 'Crema',
    precio: 4800,
    imagen: 'imagenes/vela-vainilla.jpg',
  },
  {
    id: 'vela-citricos',
    nombre: 'Citricos del Alba',
    aroma: 'Mandarina y pomelo rosado',
    color: 'Melocoton',
    precio: 5000,
    imagen: 'imagenes/vela-citricos.jpg',
  },
  {
    id: 'vela-sandalo',
    nombre: 'Sandalo Nocturno',
    aroma: 'Sandalo y patchouli',
    color: 'Dorado calido',
    precio: 5400,
    imagen: 'imagenes/vela-sandalo.jpg',
  },
  {
    id: 'vela-cafe',
    nombre: 'Latte de Vainilla',
    aroma: 'Cafe dulce y especias',
    color: 'Beige tostado',
    precio: 5300,
    imagen: 'imagenes/vela-cafe.jpg',
  },
  {
    id: 'vela-miel',
    nombre: 'Miel y Higos',
    aroma: 'Miel con higos y nuez',
    color: 'Crema dorada',
    precio: 5500,
    imagen: 'imagenes/vela-miel.jpg',
  },
  {
    id: 'vela-bosque',
    nombre: 'Bosque Suave',
    aroma: 'Cedro y bergamota',
    color: 'Verde claro',
    precio: 5100,
    imagen: 'imagenes/vela-bosque.jpg',
  },
  {
    id: 'vela-limon',
    nombre: 'Limonada Dulce',
    aroma: 'Limon y vainilla',
    color: 'Amarillo pastel',
    precio: 4700,
    imagen: 'imagenes/vela-limon.jpg',
  },
];

const opiniones = [
  {
    nombre: 'Mariana López',
    ciudad: 'Palermo',
    estrellas: 5,
    comentario:
      'Compré la Brisa de Lavanda y el aroma dura toda la tarde. Ideal para estudiar tranqui.',
    foto: 'imagenes/avatar-01.svg',
  },
  {
    nombre: 'Lucía Fernández',
    ciudad: 'Caballito',
    estrellas: 4,
    comentario:
      'La Latte de Vainilla viene lista para regalo. Me salvó para un cumpleaños de última hora.',
    foto: 'imagenes/avatar-02.svg',
  },
  {
    nombre: 'Carlos Méndez',
    ciudad: 'Belgrano',
    estrellas: 5,
    comentario: 'Pedí combo para mi living y llegó todo impecable. El color crema queda genial.',
    foto: 'imagenes/avatar-03.svg',
  },
  {
    nombre: 'Sofía Ríos',
    ciudad: 'San Isidro',
    estrellas: 5,
    comentario: 'La vela de Miel e Higos es mi favorita. Aroma cálido sin ser invasivo.',
    foto: 'imagenes/avatar-04.svg',
  },
  {
    nombre: 'Pablo Duarte',
    ciudad: 'Almagro',
    estrellas: 4,
    comentario: 'Me encantó el detalle de la tarjeta escrita a mano. Ideal para regalar.',
    foto: 'imagenes/avatar-05.svg',
  },
];

let indiceOpinion = 0;

// Funciones del carrito
function obtenerCarrito() {
  const guardado = localStorage.getItem(CLAVE_CARRITO);
  return guardado ? JSON.parse(guardado) : [];
}

function guardarCarrito(carrito) {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
  actualizarContador();
}

function actualizarContador() {
  const carrito = obtenerCarrito();
  const total = carrito.reduce((sum, item) => sum + item.cantidad, 0);
  document.querySelectorAll('#contador-carrito').forEach((el) => (el.textContent = total));
}

function formatearPrecio(valor) {
  return '$' + valor.toLocaleString('es-AR');
}

function mostrarProductos() {
  const contenedor = document.getElementById('lista-productos');
  if (!contenedor) return;

  productos.forEach((producto) => {
    const tarjeta = document.createElement('article');
    tarjeta.className = 'product-item';
    tarjeta.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}" class="product-picture">
      <h3>${producto.nombre}</h3>
      <p>Aroma: ${producto.aroma}</p>
      <p>Color: ${producto.color}</p>
      <div class="product-price">${formatearPrecio(producto.precio)}</div>
      <button class="boton-principal" onclick="agregarAlCarrito('${producto.id}')">Agregar</button>
    `;
    contenedor.appendChild(tarjeta);
  });
}

function agregarAlCarrito(id) {
  const producto = productos.find((p) => p.id === id);
  if (!producto) return;

  const carrito = obtenerCarrito();
  const existente = carrito.find((item) => item.id === id);

  if (existente) {
    existente.cantidad++;
  } else {
    carrito.push({
      id: producto.id,
      nombre: producto.nombre,
      aroma: producto.aroma,
      color: producto.color,
      precio: producto.precio,
      cantidad: 1,
    });
  }

  guardarCarrito(carrito);
  mostrarMensaje('Producto agregado al carrito');
}

function mostrarMensaje(texto) {
  const mensaje = document.createElement('div');
  mensaje.className = 'mensaje';
  mensaje.textContent = texto;
  document.body.appendChild(mensaje);

  setTimeout(() => mensaje.classList.add('visible'), 50);
  setTimeout(() => {
    mensaje.classList.remove('visible');
    setTimeout(() => mensaje.remove(), 300);
  }, 2000);
}

// Funciones del carousel
function mostrarOpinion(indice) {
  const tarjeta = document.getElementById('tarjeta-opinion');
  const puntos = document.querySelectorAll('.punto-opinion');

  if (!tarjeta || indice < 0 || indice >= opiniones.length) return;

  const opinion = opiniones[indice];
  const estrellas = '★'.repeat(opinion.estrellas) + '☆'.repeat(5 - opinion.estrellas);

  tarjeta.innerHTML = `
    <div class="cabecera-opinion">
      <img class="avatar-opinion" src="${opinion.foto}" alt="Foto de ${opinion.nombre}">
      <div>
        <div class="nombre-opinion">${opinion.nombre} · ${opinion.ciudad}</div>
        <div class="estrellas-opinion">${estrellas}</div>
      </div>
    </div>
    <p class="texto-opinion">${opinion.comentario}</p>
  `;

  puntos.forEach((punto, i) => {
    punto.classList.toggle('activo', i === indice);
  });

  indiceOpinion = indice;
}

function cambiarOpinion(direccion) {
  const nuevoIndice = (indiceOpinion + direccion + opiniones.length) % opiniones.length;
  mostrarOpinion(nuevoIndice);
}

// Funciones del carrito (para páginas de carrito y pedido)
function mostrarTablaCarrito() {
  const contenedor = document.getElementById('filas-carrito');
  const vacio = document.getElementById('carrito-vacio');
  const tabla = document.getElementById('tabla-carrito');
  const totalElemento = document.getElementById('total-carrito');

  if (!contenedor) return;

  const carrito = obtenerCarrito();

  if (carrito.length === 0) {
    if (vacio) vacio.hidden = false;
    if (tabla) tabla.hidden = true;
    actualizarContador();
    return;
  }

  if (vacio) vacio.hidden = true;
  if (tabla) tabla.hidden = false;

  contenedor.innerHTML = '';
  let total = 0;

  carrito.forEach((item) => {
    const fila = document.createElement('div');
    fila.className = 'cart-line';
    const subtotal = item.precio * item.cantidad;
    total += subtotal;

    fila.innerHTML = `
      <span><strong>${item.nombre}</strong><br>Aroma: ${item.aroma}<br>Color: ${item.color}</span>
      <span>${formatearPrecio(item.precio)}</span>
      <span>
        <div class="qty-box">
          <button class="qty-button" onclick="cambiarCantidad('${item.id}', -1)">-</button>
          <span>${item.cantidad}</span>
          <button class="qty-button" onclick="cambiarCantidad('${item.id}', 1)">+</button>
        </div>
      </span>
      <span>${formatearPrecio(subtotal)}</span>
      <span><button class="remove-button" onclick="eliminarProducto('${
        item.id
      }')">Eliminar</button></span>
    `;
    contenedor.appendChild(fila);
  });

  if (totalElemento) totalElemento.textContent = formatearPrecio(total);
  actualizarContador();
}

function cambiarCantidad(id, delta) {
  const carrito = obtenerCarrito();
  const item = carrito.find((i) => i.id === id);
  if (!item) return;

  item.cantidad += delta;
  if (item.cantidad <= 0) {
    carrito.splice(carrito.indexOf(item), 1);
  }

  guardarCarrito(carrito);
  mostrarTablaCarrito();
}

function eliminarProducto(id) {
  const carrito = obtenerCarrito();
  const indice = carrito.findIndex((item) => item.id === id);
  if (indice === -1) return;

  carrito.splice(indice, 1);
  guardarCarrito(carrito);
  mostrarTablaCarrito();
  mostrarMensaje('Producto eliminado');
}

function finalizarCompra() {
  const carrito = obtenerCarrito();
  if (carrito.length === 0) {
    mostrarMensaje('Tu carrito está vacío');
    return;
  }

  const total = carrito.reduce((sum, item) => sum + item.precio * item.cantidad, 0);
  localStorage.setItem(
    'pedidoVelas',
    JSON.stringify({
      fecha: new Date().toISOString(),
      total: total,
      items: carrito,
    })
  );

  guardarCarrito([]);
  const destino = window.location.pathname.includes('/paginas/')
    ? 'pedido.html'
    : 'paginas/pedido.html';
  window.location.href = destino;
}

function mostrarPedido() {
  const contenedor = document.getElementById('detalles-pedido');
  const mensajeVacio = document.getElementById('pedido-vacio');

  if (!contenedor || !mensajeVacio) return;

  const guardado = localStorage.getItem('pedidoVelas');
  if (!guardado) {
    mensajeVacio.hidden = false;
    return;
  }

  const pedido = JSON.parse(guardado);
  if (!pedido || !pedido.items || pedido.items.length === 0) {
    mensajeVacio.hidden = false;
    return;
  }

  mensajeVacio.hidden = true;
  contenedor.hidden = false;

  let resumen = `<p><strong>Fecha guardada:</strong> ${new Date(pedido.fecha).toLocaleString(
    'es-AR'
  )}</p>`;
  resumen += `<p><strong>Total:</strong> ${formatearPrecio(pedido.total)}</p>`;
  resumen += '<h2>Productos</h2><ul class="order-list">';

  pedido.items.forEach((item) => {
    resumen += `<li class="order-item"><strong>${item.nombre}</strong> · ${
      item.cantidad
    } unidad(es) · ${formatearPrecio(item.precio * item.cantidad)}</li>`;
  });

  resumen +=
    '</ul><p class="note-text">Podés volver al catálogo para realizar otro pedido cuando quieras.</p>';
  contenedor.innerHTML = resumen;
}

// Inicialización
document.addEventListener('DOMContentLoaded', function () {
  // Agregar estilos para mensajes
  if (!document.getElementById('estilo-mensaje')) {
    const estilo = document.createElement('style');
    estilo.id = 'estilo-mensaje';
    estilo.textContent =
      '.mensaje{position:fixed;bottom:24px;right:24px;background:#7a5a2d;color:#f6efe6;padding:12px 20px;border-radius:6px;box-shadow:0 6px 20px rgba(0,0,0,0.15);opacity:0;transform:translateY(10px);transition:opacity 0.3s ease,transform 0.3s ease;font-size:0.95rem;z-index:999;} .mensaje.visible{opacity:1;transform:translateY(0);} @media(max-width:600px){.mensaje{left:50%;right:auto;transform:translate(-50%,10px);}}';
    document.head.appendChild(estilo);
  }

  // Inicializar según la página
  mostrarProductos();
  actualizarContador();
  mostrarTablaCarrito();
  mostrarPedido();

  // Carousel
  const btnAnterior = document.getElementById('anterior-opinion');
  const btnSiguiente = document.getElementById('siguiente-opinion');
  const puntos = document.querySelectorAll('.punto-opinion');

  if (btnAnterior) btnAnterior.onclick = () => cambiarOpinion(-1);
  if (btnSiguiente) btnSiguiente.onclick = () => cambiarOpinion(1);

  puntos.forEach((punto, i) => {
    punto.onclick = () => mostrarOpinion(i);
  });

  // Botón finalizar compra
  const botonFinalizar = document.getElementById('boton-finalizar');
  if (botonFinalizar) botonFinalizar.onclick = finalizarCompra;

  // Mostrar primera opinión
  mostrarOpinion(0);
});
