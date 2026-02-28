const api_url = "http://localhost:3000/tarefas"

//Server para redenrizar os itens criados e cria-los
function renderizarTabela(tarefas) {
    const tabela = document.getElementById('tabelaTarefa');
    tabela.innerHTML = "";

    //Server para deixar em ordem as tarefas criadas
    tarefas.sort((a, b) => {
        if (a.sta === "concluida") return 1;
        if (b.sta === "concluida") return -1;
        return 0;
    });

    tarefas.forEach(taref => {

        const tr = document.createElement('tr');

        //Adiciona a class concluida para o itens
        if (taref.sta === "concluida") {
            tr.classList.add("concluida");
        }

        //Cria a parte do html da tarefa
        tr.innerHTML = `
            <td>${taref.id}</td>
            <td>${taref.titulo}</td>
            <td>${taref.descricao}</td>
            <td>${taref.sta}</td>
            <td>${taref.prioridade}</td>
            <td>${taref.dataCriacao}</td>
            <td>
                <button onclick="editarTarefas(${taref.id}, 
                 '${taref.titulo}', 
                 '${taref.descricao}', 
                 '${taref.sta}', 
                 '${taref.prioridade}', 
                 '${taref.dataCriacao}')">
                 Editar
                </button>
                <button onclick="excluirTarefa(${taref.id})">
                 Excluir
                </button>
            </td>
        `;

        tabela.appendChild(tr);
    });
}

//Serve para carregar os itens já exitidos
async function carregartarefas() {
    const response = await fetch(api_url);
    const tarefas = await response.json();
    renderizarTabela(tarefas);
}

//Serve para buscar o item e só aparecer aquele que eu escolher, apartir do status
async function Buscar() {
    try {
        const status = document.getElementById('prioridadeFiltro').value;

        let url = api_url;

        if (status) {   
            url = `${api_url}/status/${status}`;
        }

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Erro ao buscar tarefas");
        }

        const tarefas = await response.json();

        renderizarTabela(tarefas);

    } catch (error) {
        console.error(error);
    }
}

//coloca o Buscar em ação
document.getElementById("prioridadeFiltro").addEventListener("change", Buscar);

//Serve para colocar e ler as tarefas criadas
document.getElementById('tarefaForm').addEventListener('submit', async (e) => {

    e.preventDefault();

    const id = document.getElementById('id').value;
    const titulo = document.getElementById('titulo').value;
    const descricao = document.getElementById('descricao').value;
    const sta = document.getElementById('sta').value;
    const prioridade = document.getElementById('prioridade').value;

    const hoje = new Date();
    const dataCriacao = hoje.toLocaleDateString('pt-BR');

    const tarefas = {
        titulo,
        descricao,
        sta,
        prioridade,
        dataCriacao
    };

    try {

        if (id) {
            await fetch(`${api_url}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(tarefas)
            });
        } else {
            await fetch(api_url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(tarefas)
            });
        }

    } catch (err) {
        console.error(err);
    }

    e.target.reset();
    document.getElementById('id').value = '';
    carregartarefas();
});

//Serve para editar as tarefas já criadas
function editarTarefas(id, titulo, descricao, sta, prioridade, dataCriacao) {
    document.getElementById('id').value = id;
    document.getElementById('titulo').value = titulo;
    document.getElementById('descricao').value = descricao;
    document.getElementById('sta').value = sta;
    document.getElementById('prioridade').value = prioridade;
    document.getElementById('dataCriacao').value = dataCriacao;
}

//Server para excluir as tarefas criadas
async function excluirTarefa(id) {
    if (confirm('Tem certeza que deseja excluir essa tarefa?')) {
        await fetch(`${api_url}/${id}`, { method: 'DELETE' });
        carregartarefas();
    }
}

//Carrega a pagina quando abre
window.addEventListener("DOMContentLoaded", carregartarefas);