const productos = {
    rolex: {
        nombre: "Rolex",
        descripcion: "La excelencia en relojería suiza desde 1905",
        modelos: [
            {
                id: "rolex-1",
                nombre: "Rlx Diamond Quartz Dorado Tablero Negro",
                descripcion: "Perfecto para quienes buscan una pieza llamativa, elegante y con un acabado premium que refleje personalidad y sofisticación.",
                precio: 1,
                imagen: "imagenes/Rolex1.jpg"
            },
            {
                id: "rolex-2",
                nombre: "Rolex Submariner",
                descripcion: " Un reloj que combina sofisticación y resistencia, perfecto tanto para ocasiones formales como para el uso diario.",
                precio: 2,
                imagen: "imagenes/Rolex2.jpg"
            },
            {
                id: "rolex-3",
                nombre: "Rolex Oyster Perpetual Datejust Azul",
                descripcion: "Fabricado en acero inoxidable pulido, este modelo combina resistencia, precisión y elegancia. Ideal para quienes buscan un reloj distinguido con un toque deportivo y moderno.",
                precio: 3,
                imagen: "imagenes/Rolex3.jpg"
            },
            {
                id: "rolex-4",
                nombre: "Rolex Oyster Perpetual Datejust Dorado con Detalles de Diamantes",
                descripcion: "Un reloj que combina sofisticación, brillo y precisión suiza, ideal para quienes buscan una pieza que refleje elegancia y distinción.",
                precio: 4,
                imagen: "imagenes/Rolex4.jpg"
            }
        ]
    },
    patek: {
        nombre: "Patek Philippe",
        descripcion: "Tradición y prestigio desde 1839",
        modelos: [
            {
                id: "patek-1",
                nombre: "1",
                descripcion: "I",
                precio: 1,
                imagen: "imagenes/Rolex1.jpg"
            },
            {
                id: "patek-2",
                nombre: "2 ",
                descripcion: "E",
                precio: 2,
                imagen: "imagenes/Rolex1.jpg"
            },
            {
                id: "patek-3",
                nombre: "3",
                descripcion: "D",
                precio: 3,
                imagen: "imagenes/Rolex1.jpg"
            },
            {
                id: "patek-4",
                nombre: "4",
                descripcion: "C",
                precio: 4,
                imagen: "imagenes/Rolex1.jpg"
            }
        ]
    },
    omega: {
        nombre: "Omega",
        descripcion: "Precisión y elegancia desde 1848",
        modelos: [
            {
                id: "omega-1",
                nombre: " 1",
                descripcion: "",
                precio: 1,
                imagen: "imagenes/Rolex1.jpg"
            },
            {
                id: "omega-2",
                nombre: "2",
                descripcion: "",
                precio: 2,
                imagen: "imagenes/Rolex5.jpg"
            },
            {
                id: "omega-3",
                nombre: "3",
                descripcion: "",
                precio: 3,
                imagen: "imagenes/Rolex1.jpg"
            },
            {
                id: "omega-4",
                nombre: "4",
                descripcion: "",
                precio: 4,
                imagen: "imagenes/Rolex1.jpg"
            }
        ]
    },
    cartier: {
        nombre: "Cartier",
        descripcion: "El joyero de los reyes desde 1847",
        modelos: [
            {
                id: "cartier-1",
                nombre: "1",
                descripcion: "",
                precio: 1,
                imagen: "imagenes/Rolex1.jpg"
            },
            {
                id: "cartier-2",
                nombre: "2",
                descripcion: "",
                precio: 2,
                imagen: "imagenes/Rolex1.jpg"
            },
            {
                id: "cartier-3",
                nombre: "3",
                descripcion: "",
                precio: 3,
                imagen: "imagenes/Rolex1.jpg"
            },
            {
                id: "cartier-4",
                nombre: "4",
                descripcion: "",
                precio: 4,
                imagen: "imagenes/Rolex1.jpg"
            }
        ]
    },
    audemars: {
        nombre: "Audemars Piguet",
        descripcion: "Tradición de la alta relojería desde 1875",
        modelos: [
            {
                id: "audemars-1",
                nombre: "1",
                descripcion: "",
                precio: 1,
                imagen: "imagenes/Rolex1.jpg"
            },
            {
                id: "audemars-2",
                nombre: "2",
                descripcion: "",
                precio: 2,
                imagen: "imagenes/Rolex1.jpg"
            },
            {
                id: "audemars-3",
                nombre: "3",
                descripcion: "",
                precio: 3,
                imagen: "imagenes/Rolex1.jpg"
            },
            {
                id: "audemars-4",
                nombre: "4",
                descripcion: "",
                precio: 4,
                imagen: "imagenes/Rolex1.jpg"
            }
        ]
    },
    tag: {
        nombre: "TAG Heuer",
        descripcion: "Vanguardia y precisión deportiva desde 1860",
        modelos: [
            {
                id: "tag-1",
                nombre: "1",
                descripcion: "",
                precio: 1,
                imagen: "imagenes/Rolex1.jpg"
            },
            {
                id: "tag-2",
                nombre: "2",
                descripcion: "",
                precio: 2,
                imagen: "imagenes/Rolex1.jpg"
            },
            {
                id: "tag-3",
                nombre: "3",
                descripcion: "",
                precio: 3,
                imagen: "imagenes/Rolex1.jpg"
            },
            {
                id: "tag-4",
                nombre: "4",
                descripcion: "",
                precio: 4,
                imagen: "imagenes/Rolex1.jpg"
            }
        ]
    }
};
function obtenerMarca() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('marca');
}
function formatearPrecio(precio) {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0
    }).format(precio);
}

function cargarProductos() {
    const marca = obtenerMarca();
    const container = document.getElementById('productos-container');
    const brandName = document.getElementById('brand-name');
    const brandDescription = document.getElementById('brand-description');
    if (!marca || !productos[marca]) {
        container.innerHTML = '<div class="no-productos">Marca no encontrada</div>';
        return;
    }
    const dataMarca = productos[marca];
    brandName.textContent = dataMarca.nombre;
    brandDescription.textContent = dataMarca.descripcion;
    container.innerHTML = '';
    dataMarca.modelos.forEach(modelo => {
        const card = document.createElement('div');
        card.className = 'producto-card';
        card.innerHTML = `
            <div class="producto-imagen">
            <img src = "${modelo.imagen}" alt="${modelo.nombre}">
            </div>
            <div class="producto-info">
                <h3 class="producto-nombre">${modelo.nombre}</h3>
                <p class="producto-descripcion">${modelo.descripcion}</p>
                <div class="producto-precio">${formatearPrecio(modelo.precio)}</div>
                <button class="btn-agregar" onclick="agregarAlCarrito('${modelo.id}', '${dataMarca.nombre}', '${modelo.nombre}', ${modelo.precio})">
                    <i class="fas fa-cart-plus"></i> Agregar al Carrito
                </button>
            </div>
        `;
        container.appendChild(card);
    });
}
function agregarAlCarrito(id, marca, nombre, precio) {
    const producto = {
        id: id,
        marca: marca,
        nombre: nombre,
        precio: precio,
        cantidad: 1
    };
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const index = carrito.findIndex(item => item.id === id);
    if (index !== -1) {
        carrito[index].cantidad++;
    } else {
        carrito.push(producto);
    }
    localStorage.setItem('carrito', JSON.stringify(carrito));
    actualizarContadorCarrito();
    mostrarNotificacion(`${nombre} agregado al carrito`);
}
function actualizarContadorCarrito() {
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const total = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        cartCount.textContent = total;
    }
}
function mostrarNotificacion(mensaje) {
    const notif = document.createElement('div');
    notif.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #d4af37;
        color: #1a1a1a;
        padding: 20px 30px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        font-weight: bold;
        animation: slideIn 0.3s ease;
    `;
    notif.textContent = mensaje;
    document.body.appendChild(notif);
    setTimeout(() => {
        notif.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notif.remove(), 300);
    }, 2000);
}
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
document.addEventListener('DOMContentLoaded', () => {
    cargarProductos();
    actualizarContadorCarrito();
});