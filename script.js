const getData = (k) => JSON.parse(localStorage.getItem(k)) || [];
const saveData = (k, d) => localStorage.setItem(k, JSON.stringify(d));

// --- CADASTROS ---
function cadastrarTutor() {
    const nome = document.getElementById('nome').value;
    if(!nome) return alert('Insira o nome');
    const l = getData('tutores');
    l.push({id: Date.now(), nome, cpf: document.getElementById('cpf').value});
    saveData('tutores', l);
    location.href = 'index.html';
}

function cadastrarPet() {
    const l = getData('pets');
    l.push({
        id: Date.now(),
        nome: document.getElementById('nomePet').value,
        especie: document.getElementById('especie').value,
        tutorId: document.getElementById('tutorSelect').value
    });
    saveData('pets', l);
    location.href = 'index.html';
}

function registrarConsulta() {
    const l = getData('consultas');
    l.push({id: Date.now(), petId: document.getElementById('petConsulta').value, descricao: document.getElementById('descricao').value});
    saveData('consultas', l);
    location.href = 'index.html';
}

function registrarVacina() {
    const l = getData('vacinas');
    l.push({id: Date.now(), petId: document.getElementById('petSelect').value, nome: document.getElementById('nomeVacina').value});
    saveData('vacinas', l);
    location.href = 'index.html';
}

// --- CARREGAMENTO ---
function carregarTutores() {
    const s = document.getElementById('tutorSelect');
    if(s) getData('tutores').forEach(t => s.innerHTML += `<option value="${t.id}">${t.nome}</option>`);
}

function carregarPets(id) {
    const s = document.getElementById(id);
    if(s) getData('pets').forEach(p => s.innerHTML += `<option value="${p.id}">${p.nome}</option>`);
}

// --- RELATÓRIO E GERENCIAR (VISUAL UNIFICADO) ---
function renderizarConteudo(modo) {
    const div = document.getElementById(modo === 'relatorio' ? 'relatorio' : 'listaUnificada');
    if (!div) return;

    const tutores = getData('tutores');
    const pets = getData('pets');
    const vacinas = getData('vacinas');
    const consultas = getData('consultas');

    div.innerHTML = tutores.map((t, idxT) => {
        const meusPets = pets.filter(p => p.tutorId == t.id);
        return `
        <div class="card unificado" style="${modo === 'gerenciar' ? 'border-left-color: #ef4444' : ''}">
            <div class="header-linha">
                <strong>👤 Tutor: ${t.nome}</strong>
                ${modo === 'gerenciar' ? `<button class="btn danger small" onclick="remover('tutores', ${idxT})">Excluir Tutor</button>` : ''}
            </div>
            ${meusPets.map(p => {
                const vPet = vacinas.filter(v => v.petId == p.id);
                const cPet = consultas.filter(c => c.petId == p.id);
                const idxP = getData('pets').findIndex(item => item.id === p.id);
                
                return `
                <div class="detalhe-pet">
                    <div class="header-linha">
                        <strong>🐾 Pet: ${p.nome}</strong>
                        ${modo === 'gerenciar' ? `<button class="btn danger small" onclick="remover('pets', ${idxP})">Excluir Pet</button>` : ''}
                    </div>
                    <div class="historico-grid">
                        <div>
                            <small>💉 Vacinas:</small>
                            <ul>
                                ${vPet.map(v => {
                                    const idxV = getData('vacinas').findIndex(item => item.id === v.id);
                                    return `<li class="item-lista">${v.nome} ${modo === 'gerenciar' ? `<button class="btn danger tiny" onclick="remover('vacinas', ${idxV})">x</button>` : ''}</li>`;
                                }).join('') || '<li>Nenhuma</li>'}
                            </ul>
                        </div>
                        <div>
                            <small>🩺 Consultas:</small>
                            <ul>
                                ${cPet.map(c => {
                                    const idxC = getData('consultas').findIndex(item => item.id === c.id);
                                    return `<li class="item-lista">${c.descricao} ${modo === 'gerenciar' ? `<button class="btn danger tiny" onclick="remover('consultas', ${idxC})">x</button>` : ''}</li>`;
                                }).join('') || '<li>Nenhuma</li>'}
                            </ul>
                        </div>
                    </div>
                </div>`;
            }).join('') || '<p>Sem pets cadastrados</p>'}
        </div>`;
    }).join('');
}

function remover(key, index) {
    if(confirm('Apagar permanentemente?')) {
        const l = getData(key);
        l.splice(index, 1);
        saveData(key, l);
        location.reload();
    }
}