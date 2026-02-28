import mysql from 'mysql2';
import dotenv from 'dotenv';
dotenv.config();

//Criando a conecção com o banco de dados
const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

//Consegue ver se conectou ao banco de dados
connection.connect(err => {

    if(err){
        console.log("Erro ao conectar ao banco de dados: ", err);
    }else{
        console.log("Conectado ao banco com sucesso!");
    }
});

export default connection;