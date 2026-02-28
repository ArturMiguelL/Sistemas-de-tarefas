import db from './db.js';


// Essa const carrega as funções já existentes
export const listarTarefa = (req, res) =>{

    db.query('SELECT * FROM tarefas', (err, results) => {
        if(err) return res.status(500).json({erro: 'Erro ao buscar tarefas'});
        res.json(results);
    });
};

// Essa const inseri tarefas no banco
export const inserirTarefas = (req,res) =>{
    const { titulo, descricao, sta, prioridade, dataCriacao } = req.body;
    const sql = 'INSERT INTO tarefas (titulo, descricao, sta, prioridade, dataCriacao) VALUES (?, ?, ?, ?, ?)';
    db.query(sql, [titulo, descricao, sta, prioridade, dataCriacao], err=>{
         if(err) return res.status(500).json({erro: 'Erro ao buscar tarefas'});
        res.json({mensagem: 'Tarefa inserida com sucesso'});
    });
};

// Essa const edita os itens que já estão no fronte
export const atualizarTarefas = (req,res) =>{

    const { id } = req.params;
    const { titulo, descricao, sta, prioridade, dataCriacao } = req.body;

    const sql = 'UPDATE tarefas SET titulo = ?, descricao = ?, sta = ?, prioridade = ?, dataCriacao = ? WHERE id = ?';
    db.query(sql, [titulo, descricao, sta, prioridade, dataCriacao, id], err =>{

         if(err) return res.status(500).json({erro: 'Erro ao atualizar tarefa'});
        res.json({mensagem: 'Tarefa atualizada com sucesso'});
    });
};

//Essa const deleta os itens do banco atraves do id
export const excluirTarefa = (req,res) =>{

    const { id } = req.params;

    db.query('DELETE FROM tarefas WHERE id=?', [id], err =>{
         if(err) return res.status(500).json({erro: 'Erro ao excluir tarefa'});
        res.json({mensagem: 'Tarefa excluida com sucesso'});
    });
};

//Busca a terefa atraves do status
export const buscarTarefa = (req, res) =>{

    const { sta } = req.params;

    db.query('SELECT * FROM tarefas WHERE sta = ?', [sta],(err, results) => {
        if(err) return res.status(500).json({erro: 'Erro ao buscar tarefas'});
        res.json(results);
    });
};