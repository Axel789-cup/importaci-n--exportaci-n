class Libro {
    constructor(titulo, autor, genero, añoPublicacion) {
        this.titulo = titulo;
        this.autor = autor;
        this.genero = genero;
        this.añoPublicacion = añoPublicacion;
    }

    mostrarInformacion() {
        console.log("Título: " + this.titulo);
        console.log("Autor: " + this.autor);
        console.log("Género: " + this.genero);
        console.log("Año de publicación: " + this.añoPublicacion);
    }
}

export default Libro;