const express = require('express')
const app = express()
const port = 3000

const fs = require('fs')

app.listen(port, () => {
    console.log(`Servidor corriendo en el puerto: ${port}`)
})

app.get('/creditos', (req, res) => {
    const content = fs.readFileSync('data.json'); //leer el data.json
    const data = JSON.parse(content); //string a json
    res.send(data);
})

app.get('/creditos/:importe', (req, res) => {
    const { importe } = req.params;
    const content = fs.readFileSync('data.json'); //leer el data.json
    const data = JSON.parse(content); //string a json
    const encontrado = data.filter((sup) => sup.credito >= importe)
    if(!encontrado) {
        res.status(404).json({mensaje: 'No encontrado'})
    } else {
        res.send(encontrado);
    }
})

app.get('/creditos-cliente/:id', (req, res) => {
    const { id } = req.params;
    const content = fs.readFileSync('data.json'); //leer el data.json
    const data = JSON.parse(content); //string a json
    const encontrado = data.find((client) => client.id == id)
    if(!encontrado) {
        res.status(404).json({mensaje: 'No encontrado'})
    } else {
        res.send(encontrado);
    }
})