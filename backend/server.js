import express from 'express';
import dotenv from 'dotenv';
import routes from './tarefaRoutes.js';
dotenv.config();


const app = express();
app.use(express.json());
app.use('/tarefas', routes);
app.use(express.static('../frontend'));


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando com succeso em http://localhost:${PORT}`);
});