const ProductoContent = document.getElementById("ProductoContent");
const vercarrito = document.getElementById("vercarrito");
const modalContainer = document.getElementById("modal-container");
let carrito = [];

// Mostrar productos
productos.forEach((product) => {
    const content = document.createElement("div");
    content.className = "card"; // tarjeta
    content.innerHTML = `
        <img src="${product.img}" alt="${product.nombre}">
        <h3>${product.nombre}</h3>
        <p>Bs.${product.precio}</p>
    `;

    ProductoContent.append(content);

    // Crear botón de comprar
    const comprar = document.createElement("button");
    comprar.innerText = "Comprar";
    comprar.className = "comprar";
    content.appendChild(comprar);

    // Agregar al carrito al hacer clic
    comprar.addEventListener("click", () => {
        carrito.push({
            id: product.id,
            img: product.img,
            nombre: product.nombre,
            precio: product.precio,
        });
    });
});

// Ver el carrito
vercarrito.addEventListener("click", () => {
    // Limpiar contenido anterior
    modalContainer.innerHTML = "";
    modalContainer.style.display = "flex";

    // Encabezado del modal
    const modalHeader = document.createElement("div");
    modalHeader.className = "modal-header";
    modalHeader.innerHTML = `
        <h2 class="modal-header-title">COMPRAS DEL CARRITO</h2>
    `;
    modalContainer.append(modalHeader);

    // Botón para cerrar
    const modalButton = document.createElement("h1");
    modalButton.innerText = "X";
    modalButton.className = "modal-header-botton";
    modalButton.addEventListener("click", () => {
        modalContainer.style.display = "none";
    });
    modalHeader.append(modalButton);

    // Cuerpo del modal con productos
    carrito.forEach((product) => {
        const carritoContent = document.createElement("div");
        carritoContent.className = "modal-content";
        carritoContent.innerHTML = `
            <img src="${product.img}" alt="${product.nombre}">
            <h3>${product.nombre}</h3>
            <p>Bs.${product.precio}</p>
        `;
        modalContainer.append(carritoContent);
    });

    const total = carrito.reduce((acc,el)=>acc+el.precio,0);
    const totalcompra=document.createElement("div");
    totalcompra.className="total-content";
    totalcompra.innerHTML=`
        <h2>Total de la compra:Bs. ${total}</h2>
    `;
    modalContainer.append(totalcompra);
});
