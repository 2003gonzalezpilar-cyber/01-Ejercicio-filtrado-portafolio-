const tituloSeccion = document.
querySelector("h2");

// camelCase

console.log(tituloSeccion);

console.log(tituloSeccion.textContent);

tituloSeccion.textContent ="adios, muy buenas";

tituloSeccion.addEventListener
("click", desaparecer);

function desaparecer(){
    conosole.log("has hecho click");
    tituloSeccion.style.backgroundColor = "tomato"
    //tituloseccion.style.opacity = "o";
    // tituloSeccion.style.display = "none";
    tituloSeccion.style.display = "none";

    tituloSeccion.classList.toggle("desaparecer");

}

let edad= 18;
    
if(edad >=18) {
    console.log("es mayor");
} else if (edad > 60){
    console.log("váyase a casa");
} else {
    console.log("eres pequeño")
}

const elementos = document.
querySelectorAll("li");

console.log(elementos);

elementos.forEach(
    (elemento) => elemento.addEventListener
    ("click", colorRojo)
)

function colorRojo(listItem) {
    listItem.target.style.color = "red"
    const fruta =listItem.target.dataset.fruta;
    console.log(fruta);
    listItem.target.textContent = fruta;
}

const lista = document.querySelector(".lista");

const categoria = lista.dataset.caegoria;