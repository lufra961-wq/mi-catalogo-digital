
const productos = [
    {
    nombre: "Labial Balsamo Coreano",
    categoria: "Labiales Coreanos",
    precio: 13,
    imagen: "imagenes/balsamo/labial balsamo 1.png",
    imagenes: [
        "imagenes/balsamo/labial balsamo 1.png",
        "imagenes/balsamo/labial balsamo 2.png",
        "imagenes/balsamo/labial balsamo 3.png",
        "imagenes/balsamo/labial balsamo 4.png",
        "imagenes/balsamo/labial balsamo 5.png"
    ]
},
    {
        nombre: "Labial Osito Coreano x6",
        categoria: "Labiales Coreanos",
        precio: 18,
        imagenes: [
        "imagenes/labial ositox6/ositox61.png",
        "imagenes/labial ositox6/ositox63.png",
        "imagenes/labial ositox6/ositox64.png",
        "imagenes/labial ositox6/ositox65.png",
        "imagenes/labial ositox6/ositox67.png",
        ]
        
    },
     {
        nombre: "Labial Coreano 3 en 1",
        categoria: "Labiales Coreanos",
        precio: 15,
        imagenes: [
        "imagenes/Labial 3 en 1/labial31.png",
        "imagenes/Labial 3 en 1/labial32.png",
        "imagenes/Labial 3 en 1/labial33.png",
        "imagenes/Labial 3 en 1/labial34.png",
        "imagenes/Labial 3 en 1/labial35.png",
       
        ]
        
    },
    {
        nombre: "Labial Conejo Coreano x6",
        categoria: "Labiales Coreanos",
        precio: 18,
        imagenes: [
        "imagenes/Labial Conejo/labial conejo1.png",
         "imagenes/Labial Conejo/labial conejo2.png",
         "imagenes/Labial Conejo/labial conejo3.png",
         "imagenes/Labial Conejo/labial conejo4.png",
         "imagenes/Labial Conejo/labial conejo5.png",
        
        ]
        
    },
     {
        nombre: "Labial Coreano 2 en 1",
        categoria: "Labiales Coreanos",
        precio: 10,
        imagenes: [
        "imagenes/Labial 2en1/labial2en11.png",
        "imagenes/Labial 2en1/labial2en12.png",
        "imagenes/Labial 2en1/labial2en13.png",
        "imagenes/Labial 2en1/labial2en14.png",
        "imagenes/Labial 2en1/labial2en15.png",
      
        
        ]
        
    },
    {
        nombre: "Pestañas Coreanas",
        categoria: "Pestañas",
        precio: 15,
        imagenes: [
            "imagenes/Pestañas Coreanas/pestaña 1.png",
            "imagenes/Pestañas Coreanas/pestaña 2.png",
            "imagenes/Pestañas Coreanas/pestaña 3.png",
            "imagenes/Pestañas Coreanas/pestaña 4.png",
            "imagenes/Pestañas Coreanas/pestaña 5.png",
        ]
    },
    {
        nombre: "Calentadores",
        precio: 20,
        imagen: "https://placehold.co/400x300?text=Calentadores"
    },
    {
        nombre: "Rizador de pestanas",
        precio: 13,
        imagen: "https://placehold.co/400x300?text=Rizador"
    },
    {
        nombre: "Lapiz de cejas",
        precio: 10,
        imagen: "https://placehold.co/400x300?text=Lapiz"
    }
];


const contenedor = document.getElementById("catalogo");
const buscador = document.getElementById("buscador");

const ordenCategorias = [
    "Labiales Coreanos",
    "Pestañas",
    "Calentadores",
    "Aceites",
    "Accesorios"
];

function mostrarProductos(lista) {

    contenedor.innerHTML = "";

    ordenCategorias.forEach(categoria => {

        const productosCategoria = lista.filter(
            producto => producto.categoria === categoria
        );

        if (productosCategoria.length === 0) return;

        const seccion = document.createElement("section");
        seccion.className = "seccion-categoria";

        seccion.innerHTML = `
            <h2>${categoria}</h2>
            <div class="productos"></div>
        `;

        const cuadricula = seccion.querySelector(".productos");

        productosCategoria.forEach((producto, indice) => {

            const fotos = producto.imagenes || [producto.imagen];

            const tarjeta = document.createElement("article");
            tarjeta.className = "producto";

            tarjeta.innerHTML = `
                <img class="imagen-principal"
                     src="${fotos[0]}"
                     alt="${producto.nombre}">

                <h3>${producto.nombre}</h3>

                <p class="precio">
                    S/ ${producto.precio.toFixed(2)}
                </p>

                <div class="miniaturas">
                    ${fotos.map((foto, i) => `
                        <img src="${foto}"
                             class="miniatura"
                             data-indice="${i}"
                             alt="Foto ${i + 1}">
                    `).join("")}
                </div>

                <button type="button">Consultar producto</button>
            `;

            const principal = tarjeta.querySelector(".imagen-principal");

            tarjeta.querySelectorAll(".miniatura").forEach(miniatura => {

                miniatura.addEventListener("click", () => {
                    principal.src = fotos[Number(miniatura.dataset.indice)];
                });

            });

            cuadricula.appendChild(tarjeta);

        });

        contenedor.appendChild(seccion);

    });

}

buscador.addEventListener("input", () => {

    const texto = buscador.value.toLowerCase();

    const filtrados = productos.filter(producto =>
        producto.nombre.toLowerCase().includes(texto)
    );

    mostrarProductos(filtrados);

});

mostrarProductos(productos);
