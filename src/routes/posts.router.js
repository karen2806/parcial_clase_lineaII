const { Router } = require('express');
const PostService = require('../services/post.service');

const router = Router();
const postService = new PostService();

router.get('/', (req, res) => { 
    res.json(postService.get()) // devuelve todos los posts en json
})

router.post('/', (req, res) => {  
    const { title, content } = req.body // recibe los datos del post en formato json
    const post = postService.create(title, content) // crea un post con el titulo y el contenido

    res.status(201).json(post) // devuelve el post creado en json y su estado es 201 (creado)
}) 

router.put('/:id', (req, res) => { 
    const { id } = req.params // obtiene el id del post a actualizar
    const { title, content } = req.body // obtiene el titulo y el contenido del post a actualizar

    const post = postService.update(id, title, content) // actualiza el post con el id, titulo y contenido

    if (post === null) {
        return res.status(404).json({ error: 'Post not found' }) // si no encuentra el post, devuelve un error 404
    }
  
    res.status(200).json(post) // si encuentra el post, devuelve el post actualizado en json y su estado es 200 (ok)
})

router.delete('/:id', (req, res) => { 
    const { id } = req.params // obtiene el id del post a eliminar
    const post = postService.delete(id) // elimina el post con el id
  
    if (post === null) {
        return res.status(404).json({ error: 'Post not found' }) // si no encuentra el post, devuelve un error 404
    }
  
    res.status(200).json(post) // si encuentra el post, devuelve el post eliminado en json y su estado es 200 (ok)
    
})

router.get('/posts/:id', (req, res) => { 
   const { id } = req.params // obtiene el id 
   const post = postService.getbyid(id)  
    if (post === null) {
         return res.status(404).json({ error: 'Post not found' }) // si no encuentra el post, devuelve un error 404
    }   
   res.json(post) // si encuentra el post, devuelve el post en json
})

module.exports = router