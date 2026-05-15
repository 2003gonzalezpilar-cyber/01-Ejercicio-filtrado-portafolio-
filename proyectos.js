document.addEventListener("DOMContentLoaded", function () {
    const todosLosProyectos = document.querySelectorAll(".tarjeta-proyecto");
    const botonesDelFiltro = document.querySelectorAll(".boton-filtro");

    function marcarBotonComoActivo(botonPulsado) {
        botonesDelFiltro.forEach((boton) => boton.classList.remove("activo"));
        botonPulsado.classList.add("activo");
    }

    function mostrarProyectosPorCategoria(categoriaElegida) {
        todosLosProyectos.forEach((proyecto) => {
            const categoriaDelProyecto = proyecto.getAttribute("data-categoria");
            const seDebeMostrar = categoriaElegida === "todos" || categoriaDelProyecto === categoriaElegida;

            if (seDebeMostrar) {
                proyecto.style.display = "block";
            } else {
                proyecto.style.display = "none";
            }
        });
    }

    botonesDelFiltro.forEach((boton) => {
        boton.addEventListener("click", function () {
            marcarBotonComoActivo(this);
            const categoriaSeleccionada = this.getAttribute("data-categoria");
            mostrarProyectosPorCategoria(categoriaSeleccionada);
        });
    });

    // Iniciar mostrando todos los proyectos al cargar la página
    mostrarProyectosPorCategoria("todos");
});

//he necesitado muchisima ayuda para hacer esto, al principio no entendia que era realizando cambios temporales en el dom y lo quise hacer a lo bruto y nos salia, con mucha explicación de la IA y ayuda externa he conseguido que funcione, si era de otra manera no he dado con la tecla)