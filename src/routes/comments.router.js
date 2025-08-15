const { Router } = require('express');
const CommentsService = require('../services/comments.service');

const router = Router();
const commentsService = new CommentsService();

router.get('/', (req, res) => {
    res.json(commentsService.get()) // devuelve todos los comments en json
})

router.post('/', (req, res) => {
    const { postId, contenido, autor, fecha } = req.body
    const comment = commentsService.create(postId, contenido, autor, fecha)
    res.status(201).json(comment)
})

router.put('/:id', (req, res) => {
    const { id } = req.params
    const { contenido, autor, fecha } = req.body
    const comment = commentsService.update(id, contenido, autor, fecha)
    if (comment === null) {
        return res.status(404).json({ error: 'Comment not found' })
    }
    res.status(200).json(comment)
})

router.delete('/:id', (req, res) => {
    const { id } = req.params // obtiene el id del comment a eliminar
    const comment = commentsService.delete(id) // elimina el comment con el id
  
    if (comment === null) {
        return res.status(404).json({ error: 'Comment not found' }) // si no encuentra el comment, devuelve un error 404
    }
  
    res.status(200).json(comment) // si encuentra el comment, devuelve el comment eliminado en json y su estado es 200 (ok)
    
})

router.get('/:id', (req, res) => {
   const { id } = req.params // obtiene el id 
   const comment = commentsService.getbyid(id)  
    if (comment === null) {
         return res.status(404).json({ error: 'Comment not found' }) // si no encuentra el comment, devuelve un error 404
    }   
   res.json(comment) // si encuentra el comment, devuelve el comment en json
})



module.exports = router