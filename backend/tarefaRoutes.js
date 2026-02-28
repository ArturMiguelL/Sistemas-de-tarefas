import express from 'express';
//Criando rotas para o CRUD + o buscar
import{

    listarTarefa,
    inserirTarefas,
    atualizarTarefas,
    excluirTarefa,
    buscarTarefa


} from './controller.js';

const router = express.Router();

router.get('/', listarTarefa);
router.get('/status/:sta', buscarTarefa);
router.post('/', inserirTarefas);
router.put('/:id', atualizarTarefas);
router.delete('/:id', excluirTarefa);

export default router;
