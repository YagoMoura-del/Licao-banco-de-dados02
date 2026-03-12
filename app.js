const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
const produtosRoutes = require('./Routes/produtosRoutes');
app.use('/produtos', produtosRoutes);
app.listen(port, () => {
    console.log(`Servidor rodando na porta http://localhost:${port}/produtos`)
});