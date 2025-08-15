class Comment{
    #id = null; //con nmeral el atributo indica que son privados
    #postId = null;
    #contenido = null;
    #autor = null;
    #fecha = null;

    constructor(id = null, postId = null, contenido = null, autor = null, fecha = null){
        this.#id = id;
        this.#postId = postId;
        this.#contenido = contenido;
        this.#autor = autor;
        this.#fecha = fecha;
    }

    getId(){
        return this.#id;
    }
    getPostId(){
        return this.#postId;
    }
    getContenido(){
        return this.#contenido;
    }
    getAutor(){
        return this.#autor;
    }
    getFecha(){
        return this.#fecha;
    }
    setId(id){
        this.#id = id;
    }
    setPostId(postId){
        this.#postId = postId;
    }
    setContenido(contenido){
        this.#contenido = contenido;
    }
    setAutor(autor){
        this.#autor = autor;
    }
    setFecha(fecha){
        this.#fecha = fecha;
    }
    getValues(){
        return {
            id: this.#id,
            postId: this.#postId,
            contenido: this.#contenido,
            autor: this.#autor,
            fecha: this.#fecha
        }
    }   
}

module.exports = Comment