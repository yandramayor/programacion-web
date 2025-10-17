const productos = [
  {
    id: 1,
    nombre: 'Vela de lavanda',
    descripcion: 'Aroma floral y color suave',
    precio: 4200,
    imagen: 'imagenes/vela-lavanda.jpg',
  },
  {
    id: 2,
    nombre: 'Vela de vainilla',
    descripcion: 'Dulce y cálida',
    precio: 4500,
    imagen: 'imagenes/vela-vainilla.jpg',
  },
  {
    id: 3,
    nombre: 'Vela cítrica',
    descripcion: 'Refrescante y energética',
    precio: 4300,
    imagen: 'imagenes/vela-citricos.jpg',
  },
  {
    id: 4,
    nombre: 'Sándalo nocturno',
    descripcion: 'Aroma intenso con notas amaderadas',
    precio: 5400,
    imagen: 'imagenes/vela-sandalo.jpg',
  },
];

function mostrarProductos() {
  const contenedor = document.getElementById('lista-productos');
  if (!contenedor) return;
  contenedor.innerHTML = '';

  productos.forEach((producto) => {
    const card = document.createElement('article');
    card.classList.add('product-item');

    card.innerHTML = `
        <img src="${producto.imagen}" alt="${producto.nombre}" class="product-picture" />
        <h3>${producto.nombre}</h3>
        <p>${producto.descripcion}</p>
        <p><strong>$${producto.precio}</strong></p>
        <button class="boton-principal" onclick="agregarAlCarrito(${producto.id})">Agregar</button>
      `;
    contenedor.appendChild(card);
  });
}

function obtenerCarrito() {
  return JSON.parse(localStorage.getItem('carrito')) || [];
}

function guardarCarrito(carrito) {
  localStorage.setItem('carrito', JSON.stringify(carrito));
}

function agregarAlCarrito(idProducto) {
  const carrito = obtenerCarrito();
  const producto = productos.find((p) => p.id === idProducto);
  const existente = carrito.find((p) => p.id === idProducto);

  if (existente) {
    existente.cantidad++;
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }

  guardarCarrito(carrito);
  actualizarContador();
}

function actualizarContador() {
  const carrito = obtenerCarrito();
  const total = carrito.reduce((acc, p) => acc + p.cantidad, 0);
  const contador = document.getElementById('contador-carrito');
  if (contador) contador.textContent = `(${total})`;
  console.log(`Carrito actualizado (${total} productos)`);
}

function mostrarCarrito() {
  const tbody = document.querySelector('#tabla-carrito tbody');
  const totalCarrito = document.getElementById('total-carrito');
  const carrito = obtenerCarrito();
  if (!tbody) return;

  tbody.innerHTML = '';
  let total = 0;

  carrito.forEach((item, index) => {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;

    const fila = document.createElement('tr');
    fila.innerHTML = `
        <td>${item.nombre}</td>
        <td>$${item.precio}</td>
        <td>
          <button onclick="cambiarCantidad(${index}, -1)">-</button>
          ${item.cantidad}
          <button onclick="cambiarCantidad(${index}, 1)">+</button>
        </td>
        <td>$${subtotal}</td>
        <td><button onclick="eliminarProducto(${index})">Eliminar</button></td>
      `;
    tbody.appendChild(fila);
  });

  totalCarrito.textContent = carrito.length ? `Total: $${total}` : 'Tu carrito está vacío';
}

function cambiarCantidad(index, delta) {
  const carrito = obtenerCarrito();
  carrito[index].cantidad += delta;
  if (carrito[index].cantidad <= 0) carrito.splice(index, 1);
  guardarCarrito(carrito);
  mostrarCarrito();
  actualizarContador();
}

function eliminarProducto(index) {
  const carrito = obtenerCarrito();
  carrito.splice(index, 1);
  guardarCarrito(carrito);
  mostrarCarrito();
  actualizarContador();
}

function finalizarCompra() {
  const carrito = obtenerCarrito();
  if (!carrito.length) return alert('Tu carrito está vacío');

  localStorage.setItem('pedido', JSON.stringify(carrito));
  localStorage.removeItem('carrito');
  window.location.href = '../paginas/pedido.html';
}

function mostrarPedido() {
  const pedido = JSON.parse(localStorage.getItem('pedido'));
  const contenedor = document.getElementById('resumen-pedido');
  if (!pedido || !contenedor) return;

  let total = 0;
  pedido.forEach((p) => {
    const linea = document.createElement('p');
    const subtotal = p.precio * p.cantidad;
    total += subtotal;
    linea.textContent = `${p.nombre} (${p.cantidad}) - $${subtotal}`;
    contenedor.appendChild(linea);
  });

  const totalEl = document.createElement('p');
  totalEl.innerHTML = `<strong>Total: $${total}</strong>`;
  contenedor.appendChild(totalEl);
}

document.addEventListener('DOMContentLoaded', () => {
  mostrarProductos();
  mostrarCarrito();
  mostrarPedido();
  actualizarContador();
});
