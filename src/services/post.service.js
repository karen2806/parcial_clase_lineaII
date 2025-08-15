const crypto = require('crypto')
const { requests } = require('express')

class PostService {
    posts = [] //atributo de clase 

    get() {
        return this.posts // devuelve todos los posts
    }

    create(title, content) {
        const id = crypto.randomUUID() // genera un id unico 
        const post = { id, title, content } // crea un post con el id y el contenido

        this.posts.push(post) // agrega el post al array de posts

        return post
    }

    update(id, title, content){
        const index = this.posts.findIndex((post) => post.id === id) // busca el post con el id
            
        if (index === -1) {
            return null // si no lo encuentra, devuelve null
        }
        this.posts[index].title = title // actualiza el titulo del post
        this.posts[index].content = content // actualiza el contenido del post
        return this.posts[index] // devuelve el post actualizado
    }
    delete(id){
        const index= this.posts.findIndex((post) => post.id === id) // busca el post con el id
        if (index === -1) {
            return null // si no lo encuentra, devuelve null
        }
        this.posts.splice(index, 1) // elimina el post con el id
        return this.posts[index] // devuelve el post eliminado
    }
    getbyid(id) {
        const index= this.posts.findIndex((post) => post.id === id) // busca el post con el id
        if (index === -1) {
            return null // si no lo encuentra, devuelve null
        }
        return this.posts[index]
       
    }

    


}

module.exports = PostService //todo se debe exportar