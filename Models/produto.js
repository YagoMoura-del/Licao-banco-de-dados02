const sqlite3 = require('sqlite3').verbose();
const dbPath = './Infra/database.db';

function openDbConection() {
    let db = new sqlite3.Database(dbPath, sqlite3.OPEN_READWRITE, (err) => {
        if (err) {
            console.error('Erro ao conectar com o banco de dados: ,', err.message);
        }
    });
    return db;
} 

function getAllProdutos(callback) {
    const db = openDbConection();
    db.all('SELECT * FROM produtos', [], (err, rows) => {
        db.close();
        callback(err, rows);
    });
}

function getProdutoById(id, callback) {
    const db = openDbConection();
    db.get('SELECT * FROM produtos WHERE id = ?', [id], (err, row) => {
        db.close();
        callback(err, row);
    });
}

function createProduto(produto, callback) {
    const { nome, qtd, preco, categoria, local } = produto;
    const db = openDbConection();
    db.run("INSERT INTO produtos (nome, qtd, preco, categoria, local) VALUES(?,?,?,?,?)",
        [nome, qtd, preco, categoria, local], function (err) {
            db.close();
            callback(err, { id: this.lastID })
        }
    );
}

function updateProduto(id, produto, callback) {
    const { nome, qtd, preco, categoria, local } = produto;
    const db = openDbConection();
    db.run(' UPDATE produtos SET nome = ?, qtd=?, preco=?, categoria=?, local=? WHERE id = ?',
        [nome, qtd, preco, categoria, local, id], function (err) {
            db.close();
            callback(err, { changes: this.changes });
        }
    );
}

function deleteProduto(id, callback) {
    const db = openDbConection();
    db.run('DELETE FROM produtos WHERE id = ?', [id], function (err) {
        db.close();
        callback(err, { changes: this.changes });
    });
}

module.exports = {
    getAllProdutos,
    getProdutoById,
    createProduto,
    updateProduto,
    deleteProduto
}