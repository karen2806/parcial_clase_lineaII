const { Router } = require('express');
const postsRouter = require('./posts.router');
const commentsRouter = require('./comments.router');
const router = Router();

function setupRoutes(app) {
    app.use('/api', router);
    router.use('/posts', postsRouter);
    router.use('/comments', commentsRouter);
}

module.exports = setupRoutes;