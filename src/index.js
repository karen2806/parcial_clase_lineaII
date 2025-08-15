const express = require('express')
const setupRoutes = require('./routes')


const app = express()
const port = 3001

app.use(express.json()) // para que el backend pueda recibir datos en formato json

setupRoutes(app) // configura las rutas del backend


//rutas para comments

app.listen(port, () => {
    console.log(`el servidor backend ${port}`)
})
