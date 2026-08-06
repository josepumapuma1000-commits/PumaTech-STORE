/* =====================================================
   PUMATECH STORE
   ARCHIVO: js/script.js
   VERSIÓN MEJORADA
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    "use strict";


    /* =================================================
       1. CONFIGURACIÓN GENERAL
    ================================================= */

    const NUMERO_WHATSAPP = "51937342376";
    const CLAVE_CARRITO = "pumatech_carrito";


    /* =================================================
       2. ELEMENTOS DEL HTML
    ================================================= */

    const encabezado = document.getElementById("encabezado");

    const botonMenu = document.getElementById("boton-menu");
    const menu = document.getElementById("menu");
    const enlacesMenu = document.querySelectorAll("#menu a");

    const carrusel = document.getElementById("carrusel");

    const carruselContenedor = document.getElementById(
        "carrusel-contenedor"
    );

    const diapositivas = document.querySelectorAll(
        ".diapositiva"
    );

    const botonAnterior = document.getElementById("anterior");
    const botonSiguiente = document.getElementById("siguiente");

    const indicadores = document.querySelectorAll(
        ".indicador"
    );

    const botonesFiltro = document.querySelectorAll(
        ".boton-filtro"
    );

    const botonesCategoria = document.querySelectorAll(
        ".filtro-categoria"
    );

    const tarjetasProductos = document.querySelectorAll(
        ".tarjeta-producto"
    );

    const campoBusqueda = document.getElementById(
        "buscar-producto"
    );

    const botonLimpiarBusqueda = document.getElementById(
        "limpiar-busqueda"
    );

    const mensajeBusqueda = document.getElementById(
        "mensaje-busqueda"
    );

    const botonesAgregar = document.querySelectorAll(
        ".boton-agregar"
    );

    const botonAbrirCarrito = document.getElementById(
        "abrir-carrito"
    );

    const botonCerrarCarrito = document.getElementById(
        "cerrar-carrito"
    );

    const carritoLateral = document.getElementById(
        "carrito"
    );

    const fondoCarrito = document.getElementById(
        "fondo-carrito"
    );

    const listaCarrito = document.getElementById(
        "lista-carrito"
    );

    const cantidadCarrito = document.getElementById(
        "cantidad-carrito"
    );

    const resumenCantidad = document.getElementById(
        "resumen-cantidad"
    );

    const totalCarrito = document.getElementById(
        "total-carrito"
    );

    const botonFinalizar = document.getElementById(
        "finalizar-compra"
    );

    const botonVaciarCarrito = document.getElementById(
        "vaciar-carrito"
    );

    const formularioContacto = document.getElementById(
        "formulario-contacto"
    );

    const botonArriba = document.getElementById(
        "boton-arriba"
    );

    const notificacion = document.getElementById(
        "notificacion"
    );

    const preguntas = document.querySelectorAll(
        ".lista-preguntas details"
    );

    const anio = document.getElementById("anio");


    /* =================================================
       3. FUNCIONES AUXILIARES
    ================================================= */

    let temporizadorNotificacion;


    function normalizarTexto(texto) {

        return String(texto)
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();

    }


    function formatoDinero(valor) {

        return "S/ " + Number(valor).toFixed(2);

    }


    function abrirEnlaceSeguro(enlace) {

        const ventana = window.open(
            enlace,
            "_blank",
            "noopener,noreferrer"
        );

        if (ventana) {
            ventana.opener = null;
        }

    }


    function mostrarNotificacion(mensaje, tipo = "normal") {

        if (!notificacion) {
            return;
        }

        clearTimeout(temporizadorNotificacion);

        notificacion.textContent = mensaje;

        notificacion.classList.remove(
            "visible",
            "error"
        );

        if (tipo === "error") {
            notificacion.classList.add("error");
        }

        notificacion.classList.add("visible");


        temporizadorNotificacion = setTimeout(
            function () {

                notificacion.classList.remove("visible");

            },
            2800
        );

    }


    function actualizarBloqueoPantalla() {

        const menuAbierto =
            menu &&
            menu.classList.contains("abierto");

        const carritoAbierto =
            carritoLateral &&
            carritoLateral.classList.contains("abierto");


        document.body.classList.toggle(
            "sin-scroll",
            Boolean(menuAbierto || carritoAbierto)
        );

    }


    /* =================================================
       4. ENCABEZADO Y BOTÓN PARA SUBIR
    ================================================= */

    function controlarDesplazamiento() {

        if (encabezado) {

            encabezado.classList.toggle(
                "desplazado",
                window.scrollY > 30
            );

        }


        if (botonArriba) {

            botonArriba.classList.toggle(
                "visible",
                window.scrollY > 500
            );

        }


        actualizarEnlaceActivo();

    }


    window.addEventListener(
        "scroll",
        controlarDesplazamiento,
        { passive: true }
    );


    if (botonArriba) {

        botonArriba.addEventListener(
            "click",
            function () {

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }
        );

    }


    /* =================================================
       5. MENÚ PARA CELULARES
    ================================================= */

    function abrirMenu() {

        if (!menu || !botonMenu) {
            return;
        }

        menu.classList.add("abierto");

        botonMenu.textContent = "✕";

        botonMenu.setAttribute(
            "aria-label",
            "Cerrar menú"
        );

        botonMenu.setAttribute(
            "aria-expanded",
            "true"
        );

        actualizarBloqueoPantalla();

    }


    function cerrarMenu() {

        if (!menu || !botonMenu) {
            return;
        }

        menu.classList.remove("abierto");

        botonMenu.textContent = "☰";

        botonMenu.setAttribute(
            "aria-label",
            "Abrir menú"
        );

        botonMenu.setAttribute(
            "aria-expanded",
            "false"
        );

        actualizarBloqueoPantalla();

    }


    if (botonMenu && menu) {

        botonMenu.addEventListener(
            "click",
            function () {

                if (menu.classList.contains("abierto")) {

                    cerrarMenu();

                } else {

                    abrirMenu();

                }

            }
        );

    }


    enlacesMenu.forEach(function (enlace) {

        enlace.addEventListener(
            "click",
            function () {

                cerrarMenu();

            }
        );

    });


    document.addEventListener(
        "click",
        function (evento) {

            if (
                menu &&
                botonMenu &&
                menu.classList.contains("abierto") &&
                !menu.contains(evento.target) &&
                !botonMenu.contains(evento.target)
            ) {

                cerrarMenu();

            }

        }
    );


    /* =================================================
       6. ENLACE ACTIVO DEL MENÚ
    ================================================= */

    function actualizarEnlaceActivo() {

        const posicionActual =
            window.scrollY + 170;

        let enlaceEncontrado = null;


        enlacesMenu.forEach(function (enlace) {

            const destino =
                enlace.getAttribute("href");

            if (
                !destino ||
                destino.charAt(0) !== "#"
            ) {
                return;
            }


            const seccion =
                document.querySelector(destino);


            if (
                seccion &&
                seccion.offsetTop <= posicionActual
            ) {

                enlaceEncontrado = enlace;

            }

        });


        enlacesMenu.forEach(function (enlace) {

            enlace.classList.toggle(
                "activo",
                enlace === enlaceEncontrado
            );

        });

    }


    /* =================================================
       7. CARRUSEL DE IMÁGENES
    ================================================= */

    let indiceActual = 0;
    let tiempoCarrusel = null;
    let inicioDeslizamiento = 0;


    function mostrarDiapositiva(indice) {

        if (
            !carruselContenedor ||
            diapositivas.length === 0
        ) {
            return;
        }


        if (indice >= diapositivas.length) {

            indiceActual = 0;

        } else if (indice < 0) {

            indiceActual =
                diapositivas.length - 1;

        } else {

            indiceActual = indice;

        }


        carruselContenedor.style.transform =
            "translateX(-" +
            indiceActual * 100 +
            "%)";


        diapositivas.forEach(
            function (diapositiva, posicion) {

                const estaActiva =
                    posicion === indiceActual;

                diapositiva.classList.toggle(
                    "activa",
                    estaActiva
                );

                diapositiva.setAttribute(
                    "aria-hidden",
                    String(!estaActiva)
                );

            }
        );


        indicadores.forEach(
            function (indicador, posicion) {

                const estaActivo =
                    posicion === indiceActual;

                indicador.classList.toggle(
                    "activo",
                    estaActivo
                );

                indicador.setAttribute(
                    "aria-current",
                    estaActivo ? "true" : "false"
                );

            }
        );

    }


    function siguienteDiapositiva() {

        mostrarDiapositiva(
            indiceActual + 1
        );

    }


    function anteriorDiapositiva() {

        mostrarDiapositiva(
            indiceActual - 1
        );

    }


    function detenerCarruselAutomatico() {

        if (tiempoCarrusel) {

            clearInterval(tiempoCarrusel);

            tiempoCarrusel = null;

        }

    }


    function iniciarCarruselAutomatico() {

        detenerCarruselAutomatico();


        if (
            diapositivas.length <= 1 ||
            document.hidden
        ) {
            return;
        }


        tiempoCarrusel = setInterval(
            siguienteDiapositiva,
            5000
        );

    }


    if (botonSiguiente) {

        botonSiguiente.addEventListener(
            "click",
            function () {

                siguienteDiapositiva();

                iniciarCarruselAutomatico();

            }
        );

    }


    if (botonAnterior) {

        botonAnterior.addEventListener(
            "click",
            function () {

                anteriorDiapositiva();

                iniciarCarruselAutomatico();

            }
        );

    }


    indicadores.forEach(function (indicador) {

        indicador.addEventListener(
            "click",
            function () {

                const indice = Number(
                    indicador.getAttribute(
                        "data-indice"
                    )
                );

                mostrarDiapositiva(indice);

                iniciarCarruselAutomatico();

            }
        );

    });


    if (carrusel) {

        carrusel.setAttribute(
            "tabindex",
            "0"
        );


        carrusel.addEventListener(
            "mouseenter",
            detenerCarruselAutomatico
        );


        carrusel.addEventListener(
            "mouseleave",
            iniciarCarruselAutomatico
        );


        carrusel.addEventListener(
            "focusin",
            detenerCarruselAutomatico
        );


        carrusel.addEventListener(
            "focusout",
            iniciarCarruselAutomatico
        );


        carrusel.addEventListener(
            "keydown",
            function (evento) {

                if (evento.key === "ArrowRight") {

                    siguienteDiapositiva();

                    iniciarCarruselAutomatico();

                }


                if (evento.key === "ArrowLeft") {

                    anteriorDiapositiva();

                    iniciarCarruselAutomatico();

                }

            }
        );


        carrusel.addEventListener(
            "touchstart",
            function (evento) {

                inicioDeslizamiento =
                    evento.changedTouches[0].clientX;

            },
            { passive: true }
        );


        carrusel.addEventListener(
            "touchend",
            function (evento) {

                const finalDeslizamiento =
                    evento.changedTouches[0].clientX;

                const diferencia =
                    inicioDeslizamiento -
                    finalDeslizamiento;


                if (Math.abs(diferencia) < 45) {
                    return;
                }


                if (diferencia > 0) {

                    siguienteDiapositiva();

                } else {

                    anteriorDiapositiva();

                }


                iniciarCarruselAutomatico();

            },
            { passive: true }
        );

    }


    document.addEventListener(
        "visibilitychange",
        function () {

            if (document.hidden) {

                detenerCarruselAutomatico();

            } else {

                iniciarCarruselAutomatico();

            }

        }
    );


    /* =================================================
       8. BUSCADOR Y FILTROS
    ================================================= */

    let categoriaActiva = "todos";


    function actualizarBotonesFiltro() {

        botonesFiltro.forEach(function (boton) {

            boton.classList.toggle(
                "activo",
                boton.getAttribute(
                    "data-filtro"
                ) === categoriaActiva
            );

        });

    }


    function aplicarFiltrosProductos() {

        let textoBusqueda = "";


        if (campoBusqueda) {

            textoBusqueda = normalizarTexto(
                campoBusqueda.value
            );

        }


        let productosEncontrados = 0;


        tarjetasProductos.forEach(
            function (producto) {

                const categoriaProducto =
                    producto.getAttribute(
                        "data-categoria"
                    ) || "";


                const nombreElemento =
                    producto.querySelector("h3");


                const descripcionElemento =
                    producto.querySelector(
                        ".informacion-producto > p"
                    );


                const nombreProducto =
                    nombreElemento
                        ? nombreElemento.textContent
                        : "";


                const descripcionProducto =
                    descripcionElemento
                        ? descripcionElemento.textContent
                        : "";


                const contenidoProducto =
                    normalizarTexto(
                        nombreProducto +
                        " " +
                        descripcionProducto +
                        " " +
                        categoriaProducto
                    );


                const coincideCategoria =
                    categoriaActiva === "todos" ||
                    categoriaProducto ===
                        categoriaActiva;


                const coincideBusqueda =
                    textoBusqueda === "" ||
                    contenidoProducto.includes(
                        textoBusqueda
                    );


                const debeMostrarse =
                    coincideCategoria &&
                    coincideBusqueda;


                producto.classList.toggle(
                    "oculto",
                    !debeMostrarse
                );


                if (debeMostrarse) {

                    productosEncontrados++;

                }

            }
        );


        actualizarBotonesFiltro();


        if (!mensajeBusqueda) {
            return;
        }


        if (
            textoBusqueda === "" &&
            categoriaActiva === "todos"
        ) {

            mensajeBusqueda.textContent = "";

        } else if (
            productosEncontrados === 0
        ) {

            mensajeBusqueda.textContent =
                "No se encontraron productos.";

        } else if (
            productosEncontrados === 1
        ) {

            mensajeBusqueda.textContent =
                "1 producto encontrado.";

        } else {

            mensajeBusqueda.textContent =
                productosEncontrados +
                " productos encontrados.";

        }

    }


    botonesFiltro.forEach(function (boton) {

        boton.addEventListener(
            "click",
            function () {

                categoriaActiva =
                    boton.getAttribute(
                        "data-filtro"
                    ) || "todos";

                aplicarFiltrosProductos();

            }
        );

    });


    botonesCategoria.forEach(function (boton) {

        boton.addEventListener(
            "click",
            function () {

                categoriaActiva =
                    boton.getAttribute(
                        "data-categoria"
                    ) || "todos";


                if (campoBusqueda) {

                    campoBusqueda.value = "";

                }


                aplicarFiltrosProductos();


                const seccionProductos =
                    document.getElementById(
                        "productos"
                    );


                if (seccionProductos) {

                    seccionProductos.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            }
        );

    });


    if (campoBusqueda) {

        campoBusqueda.addEventListener(
            "input",
            aplicarFiltrosProductos
        );

    }


    if (botonLimpiarBusqueda) {

        botonLimpiarBusqueda.addEventListener(
            "click",
            function () {

                if (campoBusqueda) {

                    campoBusqueda.value = "";

                    campoBusqueda.focus();

                }


                categoriaActiva = "todos";

                aplicarFiltrosProductos();

            }
        );

    }


    /* =================================================
       9. CARRITO DE PRODUCTOS
    ================================================= */

    let productosCarrito = [];
    let ultimoElementoEnfocado = null;


    function guardarCarrito() {

        try {

            localStorage.setItem(
                CLAVE_CARRITO,
                JSON.stringify(
                    productosCarrito
                )
            );

        } catch (error) {

            console.warn(
                "No se pudo guardar el carrito.",
                error
            );

        }

    }


    function cargarCarrito() {

        try {

            const datosGuardados =
                localStorage.getItem(
                    CLAVE_CARRITO
                );


            if (!datosGuardados) {
                return;
            }


            const datosConvertidos =
                JSON.parse(datosGuardados);


            if (!Array.isArray(datosConvertidos)) {
                return;
            }


            productosCarrito =
                datosConvertidos
                    .filter(function (producto) {

                        return (
                            producto &&
                            typeof producto.nombre ===
                                "string" &&
                            Number(producto.precio) >= 0 &&
                            Number(producto.cantidad) > 0
                        );

                    })
                    .map(function (producto) {

                        return {
                            nombre: producto.nombre,
                            precio: Number(
                                producto.precio
                            ),
                            cantidad: Number(
                                producto.cantidad
                            )
                        };

                    });

        } catch (error) {

            productosCarrito = [];

            console.warn(
                "No se pudo recuperar el carrito.",
                error
            );

        }

    }


    function calcularCantidadTotal() {

        return productosCarrito.reduce(
            function (total, producto) {

                return total +
                    producto.cantidad;

            },
            0
        );

    }


    function calcularPrecioTotal() {

        return productosCarrito.reduce(
            function (total, producto) {

                return total +
                    producto.precio *
                    producto.cantidad;

            },
            0
        );

    }


    function crearItemCarrito(
        producto,
        indice
    ) {

        const elemento =
            document.createElement("div");

        elemento.className =
            "item-carrito";


        const informacion =
            document.createElement("div");


        const nombre =
            document.createElement("h4");

        nombre.textContent =
            producto.nombre;


        const precio =
            document.createElement("p");

        precio.textContent =
            formatoDinero(
                producto.precio *
                producto.cantidad
            ) +
            " · Cantidad: " +
            producto.cantidad;


        informacion.appendChild(nombre);
        informacion.appendChild(precio);


        const botonEliminar =
            document.createElement("button");

        botonEliminar.type = "button";

        botonEliminar.className =
            "eliminar-producto";

        botonEliminar.textContent = "✕";

        botonEliminar.setAttribute(
            "aria-label",
            "Eliminar " +
                producto.nombre
        );


        botonEliminar.addEventListener(
            "click",
            function () {

                productosCarrito.splice(
                    indice,
                    1
                );

                guardarCarrito();

                actualizarCarrito();

                mostrarNotificacion(
                    "Producto eliminado del carrito."
                );

            }
        );


        elemento.appendChild(informacion);

        elemento.appendChild(
            botonEliminar
        );


        return elemento;

    }


    function actualizarCarrito() {

        if (!listaCarrito) {
            return;
        }


        listaCarrito.innerHTML = "";


        const cantidadTotal =
            calcularCantidadTotal();

        const precioTotal =
            calcularPrecioTotal();


        if (productosCarrito.length === 0) {

            const mensajeVacio =
                document.createElement("p");

            mensajeVacio.className =
                "carrito-vacio";

            mensajeVacio.textContent =
                "No agregaste productos.";

            listaCarrito.appendChild(
                mensajeVacio
            );

        } else {

            productosCarrito.forEach(
                function (
                    producto,
                    indice
                ) {

                    listaCarrito.appendChild(
                        crearItemCarrito(
                            producto,
                            indice
                        )
                    );

                }
            );

        }


        if (cantidadCarrito) {

            cantidadCarrito.textContent =
                cantidadTotal;

        }


        if (resumenCantidad) {

            resumenCantidad.textContent =
                cantidadTotal;

        }


        if (totalCarrito) {

            totalCarrito.textContent =
                formatoDinero(precioTotal);

        }


        if (botonFinalizar) {

            botonFinalizar.disabled =
                productosCarrito.length === 0;

        }


        if (botonVaciarCarrito) {

            botonVaciarCarrito.disabled =
                productosCarrito.length === 0;

        }

    }


    function agregarProducto(
        nombre,
        precio
    ) {

        const productoExistente =
            productosCarrito.find(
                function (producto) {

                    return (
                        producto.nombre ===
                        nombre
                    );

                }
            );


        if (productoExistente) {

            productoExistente.cantidad++;

        } else {

            productosCarrito.push({
                nombre: nombre,
                precio: precio,
                cantidad: 1
            });

        }


        guardarCarrito();

        actualizarCarrito();

    }


    botonesAgregar.forEach(function (boton) {

        boton.addEventListener(
            "click",
            function () {

                const nombre =
                    boton.getAttribute(
                        "data-nombre"
                    );

                const precio = Number(
                    boton.getAttribute(
                        "data-precio"
                    )
                );


                if (
                    !nombre ||
                    !Number.isFinite(precio)
                ) {

                    mostrarNotificacion(
                        "No se pudo agregar el producto.",
                        "error"
                    );

                    return;

                }


                agregarProducto(
                    nombre,
                    precio
                );


                const textoAnterior =
                    boton.textContent;


                boton.textContent =
                    "Agregado ✓";

                boton.disabled = true;


                setTimeout(function () {

                    boton.textContent =
                        textoAnterior.trim() ||
                        "Agregar";

                    boton.disabled = false;

                }, 1000);


                mostrarNotificacion(
                    nombre +
                    " fue agregado al carrito."
                );

            }
        );

    });


    /* =================================================
       10. ABRIR Y CERRAR CARRITO
    ================================================= */

    function abrirCarrito() {

        if (
            !carritoLateral ||
            !fondoCarrito
        ) {
            return;
        }


        cerrarMenu();


        ultimoElementoEnfocado =
            document.activeElement;


        carritoLateral.classList.add(
            "abierto"
        );

        fondoCarrito.classList.add(
            "activo"
        );


        carritoLateral.setAttribute(
            "aria-hidden",
            "false"
        );


        actualizarBloqueoPantalla();


        if (botonCerrarCarrito) {

            botonCerrarCarrito.focus();

        }

    }


    function cerrarCarrito() {

        if (
            !carritoLateral ||
            !fondoCarrito
        ) {
            return;
        }


        const estabaAbierto =
            carritoLateral.classList.contains(
                "abierto"
            );


        carritoLateral.classList.remove(
            "abierto"
        );

        fondoCarrito.classList.remove(
            "activo"
        );


        carritoLateral.setAttribute(
            "aria-hidden",
            "true"
        );


        actualizarBloqueoPantalla();


        if (
            estabaAbierto &&
            ultimoElementoEnfocado &&
            typeof ultimoElementoEnfocado.focus ===
                "function"
        ) {

            ultimoElementoEnfocado.focus();

        }

    }


    if (botonAbrirCarrito) {

        botonAbrirCarrito.addEventListener(
            "click",
            abrirCarrito
        );

    }


    if (botonCerrarCarrito) {

        botonCerrarCarrito.addEventListener(
            "click",
            cerrarCarrito
        );

    }


    if (fondoCarrito) {

        fondoCarrito.addEventListener(
            "click",
            cerrarCarrito
        );

    }


    if (botonVaciarCarrito) {

        botonVaciarCarrito.addEventListener(
            "click",
            function () {

                if (
                    productosCarrito.length === 0
                ) {

                    mostrarNotificacion(
                        "El carrito ya está vacío.",
                        "error"
                    );

                    return;

                }


                productosCarrito = [];


                guardarCarrito();

                actualizarCarrito();


                mostrarNotificacion(
                    "Se vació el carrito."
                );

            }
        );

    }


    /* =================================================
       11. CONSULTAR PEDIDO POR WHATSAPP
    ================================================= */

    if (botonFinalizar) {

        botonFinalizar.addEventListener(
            "click",
            function () {

                if (
                    productosCarrito.length === 0
                ) {

                    mostrarNotificacion(
                        "Primero agrega un producto.",
                        "error"
                    );

                    return;

                }


                const lineasProductos =
                    productosCarrito.map(
                        function (
                            producto,
                            indice
                        ) {

                            const subtotal =
                                producto.precio *
                                producto.cantidad;


                            return (
                                (indice + 1) +
                                ". " +
                                producto.nombre +
                                "\nCantidad: " +
                                producto.cantidad +
                                "\nSubtotal: " +
                                formatoDinero(
                                    subtotal
                                )
                            );

                        }
                    );


                const mensaje =
                    "Hola PumaTech Store.\n\n" +
                    "Deseo consultar el siguiente pedido:\n\n" +
                    lineasProductos.join(
                        "\n\n"
                    ) +
                    "\n\nTotal referencial: " +
                    formatoDinero(
                        calcularPrecioTotal()
                    ) +
                    "\n\n¿Podrían confirmarme la disponibilidad?";


                const enlace =
                    "https://wa.me/" +
                    NUMERO_WHATSAPP +
                    "?text=" +
                    encodeURIComponent(
                        mensaje
                    );


                abrirEnlaceSeguro(enlace);

            }
        );

    }


    /* =================================================
       12. FORMULARIO DE CONTACTO
    ================================================= */

    if (formularioContacto) {

        formularioContacto.addEventListener(
            "submit",
            function (evento) {

                evento.preventDefault();


                if (
                    !formularioContacto.checkValidity()
                ) {

                    formularioContacto.reportValidity();

                    mostrarNotificacion(
                        "Completa correctamente el formulario.",
                        "error"
                    );

                    return;

                }


                const campoNombre =
                    document.getElementById(
                        "nombre"
                    );

                const campoCorreo =
                    document.getElementById(
                        "correo"
                    );

                const campoProducto =
                    document.getElementById(
                        "producto"
                    );

                const campoMensaje =
                    document.getElementById(
                        "mensaje"
                    );


                const nombre =
                    campoNombre
                        ? campoNombre.value.trim()
                        : "";


                const correo =
                    campoCorreo
                        ? campoCorreo.value.trim()
                        : "";


                const producto =
                    campoProducto
                        ? campoProducto.value
                        : "";


                const mensajeConsulta =
                    campoMensaje
                        ? campoMensaje.value.trim()
                        : "";


                const texto =
                    "Hola PumaTech Store.\n\n" +
                    "Mi nombre es: " +
                    nombre +
                    "\nCorreo: " +
                    correo +
                    "\nProducto de interés: " +
                    producto +
                    "\nConsulta: " +
                    mensajeConsulta;


                const enlaceWhatsApp =
                    "https://wa.me/" +
                    NUMERO_WHATSAPP +
                    "?text=" +
                    encodeURIComponent(
                        texto
                    );


                abrirEnlaceSeguro(
                    enlaceWhatsApp
                );


                formularioContacto.reset();


                mostrarNotificacion(
                    "Tu consulta fue preparada para WhatsApp."
                );

            }
        );

    }


    /* =================================================
       13. PREGUNTAS FRECUENTES
    ================================================= */

    preguntas.forEach(
        function (preguntaActual) {

            preguntaActual.addEventListener(
                "toggle",
                function () {

                    if (!preguntaActual.open) {
                        return;
                    }


                    preguntas.forEach(
                        function (
                            otraPregunta
                        ) {

                            if (
                                otraPregunta !==
                                preguntaActual
                            ) {

                                otraPregunta.open =
                                    false;

                            }

                        }
                    );

                }
            );

        }
    );


    /* =================================================
       14. AÑO AUTOMÁTICO
    ================================================= */

    if (anio) {

        anio.textContent =
            new Date().getFullYear();

    }


    /* =================================================
       15. TECLA ESCAPE
    ================================================= */

    document.addEventListener(
        "keydown",
        function (evento) {

            if (evento.key === "Escape") {

                cerrarCarrito();

                cerrarMenu();


                if (notificacion) {

                    notificacion.classList.remove(
                        "visible"
                    );

                }

            }

        }
    );


    /* =================================================
       16. CAMBIO DE TAMAÑO DE PANTALLA
    ================================================= */

    window.addEventListener(
        "resize",
        function () {

            if (window.innerWidth > 1100) {

                cerrarMenu();

            }

        }
    );


    /* =================================================
       17. INICIAR FUNCIONES
    ================================================= */

    cargarCarrito();

    actualizarCarrito();

    aplicarFiltrosProductos();

    mostrarDiapositiva(0);

    iniciarCarruselAutomatico();

    controlarDesplazamiento();

});