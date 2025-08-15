const crypto = require('crypto')
const { requests } = require('express')

class CommentsService {
    comments = [] //atributo de clase

    get() {
        return this.comments // devuelve todos los comments
    }

    create(postId, contenido, autor, fecha) {
        const id = crypto.randomUUID() // genera un id unico
        const comment = { id, postId, contenido, autor, fecha} // crea un comment con el id, postId y el contenido

        this.comments.push(comment) // agrega el comment al array de comments

        return comment
    }
    update(id, contenido, autor, fecha){
        const index = this.comments.findIndex((comment) => comment.id === id) // busca el comment con el id
            
        if (index === -1) {
            return null // si no lo encuentra, devuelve null
        }
        this.comments[index].contenido = contenido // actualiza el contenido del comment
        this.comments[index].autor = autor // actualiza el autor del comment
        this.comments[index].fecha = fecha // actualiza la fecha del comment
        return this.comments[index] // devuelve el comment actualizado
    }
    delete(id){
        const index= this.comments.findIndex((comment) => comment.id === id) // busca el comment con el id
        if (index === -1) {
            return null // si no lo encuentra, devuelve null
        }
        this.comments.splice(index, 1) // elimina el comment con el id
        return this.comments[index] // devuelve el comment eliminado
    }
    getbyid(id) {
        const index= this.comments.findIndex((comment) => comment.id === id) // busca el comment con el id
        if (index === -1) {
            return null // si no lo encuentra, devuelve null
        }
        return this.comments[index]
       
    }
}
module.exports = CommentsService //todo se debe exportar

