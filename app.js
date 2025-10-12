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
    nombre: 'Sandalo Nocturno',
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
  console.log(`Carrito actualizado (${total} productos)`);
}

document.addEventListener('DOMContentLoaded', () => {
  mostrarProductos();
  actualizarContador();
});
