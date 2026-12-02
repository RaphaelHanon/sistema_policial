const canvas = document.getElementById('grafico-casos');
const ctx = canvas.getContext('2d');

const dados = [
    { rotulo: 'Em andamento', valor: 5, cor: '#1a3c6e' },
    { rotulo: 'Resolvidos', valor: 8, cor: '#107c41' },
    { rotulo: 'Arquivados', valor: 3, cor: '#7a8494' }
];

const margem = 30;
const larguraBarra = 70;
const base = canvas.height - margem;
const maior = Math.max(...dados.map((d) => d.valor));
const escala = (base - margem) / maior;
const espaco = (canvas.width - dados.length * larguraBarra) / (dados.length + 1);

let progresso = 0;

function desenhar() {
    // Canvas não guarda o que foi desenhado: limpa tudo antes de cada quadro
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    dados.forEach((item, i) => {
        const x = espaco + i * (larguraBarra + espaco);
        const altura = item.valor * escala * progresso;

        ctx.fillStyle = item.cor;
        ctx.fillRect(x, base - altura, larguraBarra, altura);

        ctx.fillStyle = '#1c2430';
        ctx.font = '14px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(item.rotulo, x + larguraBarra / 2, canvas.height - 8);
        ctx.fillText(item.valor, x + larguraBarra / 2, base - altura - 6);
    });
}

function animar() {
    progresso = Math.min(progresso + 0.03, 1);
    desenhar();
    if (progresso < 1) {
        requestAnimationFrame(animar);
    }
}

// Quem prefere menos movimento recebe o gráfico já pronto
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    progresso = 1;
    desenhar();
} else {
    animar();
}

// Suspeitos: funções, arrays e DOM
// (o script está no fim do body, então quando esse código roda os <li> já existem)

// Lê um <li> de suspeito e devolve um objeto comum (nome, nível e status)
// dataset sempre devolve texto, por isso o Number() no nível (coerção explícita)
function lerSuspeito(item) {
    return {
        nome: item.textContent,
        nivel: Number(item.dataset.nivel),
        status: item.dataset.status
    };
}

// Função pura: só recebe o nível e devolve a etiqueta, não mexe na página
// (if / else if / else, em ordem decrescente)
function classificarNivel(nivel) {
    if (nivel >= 3) return 'Alta';
    if (nivel === 2) return 'Média';
    return 'Baixa';
}

// switch: converte o status (texto cru do data-status) num emoji pra mostrar na página
function iconeDoStatus(status) {
    switch (status) {
        case 'investigacao':
            return '🔍';
        case 'liberado':
            return '✅';
        case 'preso':
            return '🔒';
        default:
            return '❔';
    }
}

// Junta o ícone do status com a etiqueta do nível num texto só.
// "etiqueta" é uma variável LOCAL: só existe enquanto a função está rodando.
// Fora daqui, console.log(etiqueta) daria "ReferenceError: etiqueta is not defined".
function formatarResumoSuspeito(suspeito) {
    const etiqueta = classificarNivel(suspeito.nivel);
    return `${suspeito.nome}: suspeita ${etiqueta}, status ${suspeito.status}`;
}

// tabela de consulta: liga cada etiqueta à classe de cor no CSS
const CLASSE_DO_NIVEL = {
    'Alta': 'nivel-alto',
    'Média': 'nivel-medio',
    'Baixa': 'nivel-baixo'
};

// Cria o selinho (ícone do status + etiqueta do nível) de um suspeito
function criarSeloDeSuspeita(suspeito) {
    const etiqueta = classificarNivel(suspeito.nivel);
    const icone = iconeDoStatus(suspeito.status); // usado só na dica, não aparece no selo

    const selo = document.createElement('span');
    selo.className = 'selo-nivel ' + CLASSE_DO_NIVEL[etiqueta];
    selo.textContent = etiqueta;
    selo.title = `${icone} ${formatarResumoSuspeito(suspeito)}`; // dica ao passar o mouse
    return selo;
}

// Planejamento:
// Tema: nível de suspeita dos suspeitos do caso
// Entrada: array de suspeitos (nome, nivel, status)
// Processamento: soma os níveis com for...of (acumulador) e procura, com while,
//                o primeiro suspeito de nível 3 (suspeita alta)
// Saída: os dois valores, usados no painel de resumo
// (virou função porque precisa ser recalculado toda vez que um suspeito novo é adicionado)
function calcularSomaEPrimeiraAlta(lista) {
    let soma = 0;
    for (const suspeito of lista) {
        soma += suspeito.nivel;
    }

    let indice = 0;
    let primeiraAlta = null;
    while (indice < lista.length && !primeiraAlta) {
        if (lista[indice].nivel === 3) {
            primeiraAlta = lista[indice];
        }
        indice++;
    }

    return { soma, primeiraAlta };
}

const itensSuspeitos = document.querySelectorAll('.suspeitos li');

// guarda os dados de todos os suspeitos ANTES de mexer no HTML deles
// (senão o selo que a gente cria depois entraria no textContent também)
// "suspeitos" é o array principal: o resto do script lê e também ACRESCENTA nele
const suspeitos = Array.from(itensSuspeitos, lerSuspeito);

// Para cada suspeito que já veio no HTML, só falta criar e encaixar o selo
itensSuspeitos.forEach((item, i) => {
    item.append(criarSeloDeSuspeita(suspeitos[i]));
});

// Cria um <li> inteiro para um suspeito novo (usado quando o formulário é enviado)
function criarItemSuspeito(suspeito) {
    const item = document.createElement('li');
    item.dataset.nivel = suspeito.nivel;
    item.dataset.status = suspeito.status;
    item.textContent = suspeito.nome; // nunca innerHTML com texto digitado pelo usuário
    item.append(criarSeloDeSuspeita(suspeito));
    return item;
}

// Resumo do caso
// Monta um painel com totais, usando reduce para contar por nível
// e achar o suspeito de maior suspeita
function montarResumoDoCaso(listaSuspeitos, totalEvidencias, somaDosNiveis, suspeitaEncontradaNoWhile) {
    const porNivel = listaSuspeitos.reduce((totais, suspeito) => {
        const etiqueta = classificarNivel(suspeito.nivel);
        totais[etiqueta] = (totais[etiqueta] || 0) + 1;
        return totais;
    }, {});

    const maiorSuspeita = listaSuspeitos.reduce((atual, suspeito) =>
        suspeito.nivel > atual.nivel ? suspeito : atual
    );

    const painel = document.createElement('section');
    painel.className = 'card resumo-caso';

    const titulo = document.createElement('h3');
    titulo.textContent = 'Resumo do caso';

    const linhas = [
        `Suspeitos: ${listaSuspeitos.length}`,
        `Evidências: ${totalEvidencias}`,
        `Maior suspeita: ${maiorSuspeita.nome} (${classificarNivel(maiorSuspeita.nivel)})`,
        `Por nível: Alta ${porNivel['Alta'] || 0} · Média ${porNivel['Média'] || 0} · Baixa ${porNivel['Baixa'] || 0}`,
        `Soma dos níveis: ${somaDosNiveis}`,
        `Primeira suspeita alta encontrada: ${suspeitaEncontradaNoWhile ? suspeitaEncontradaNoWhile.nome : 'nenhuma'}`
    ];

    const lista = document.createElement('ul');
    linhas.forEach((linha) => {
        const item = document.createElement('li');
        item.textContent = linha;
        lista.append(item);
    });

    painel.append(titulo, lista);
    return painel;
}

// filter pega só os suspeitos de nível alto; map transforma cada um em um texto pronto
function montarListaDestaque(suspeitosEmAlta) {
    const linhasFormatadas = suspeitosEmAlta
        .filter((suspeito) => classificarNivel(suspeito.nivel) === 'Alta')
        .map((suspeito) => formatarResumoSuspeito(suspeito));

    const secao = document.createElement('section');
    secao.className = 'card destaque-suspeitos';

    const titulo = document.createElement('h3');
    titulo.textContent = 'Suspeitos em destaque (nível alto)';
    secao.append(titulo);

    if (linhasFormatadas.length === 0) {
        const vazio = document.createElement('p');
        vazio.textContent = 'Nenhum suspeito de nível alto no momento.';
        secao.append(vazio);
        return secao;
    }

    const lista = document.createElement('ul');
    linhasFormatadas.forEach((linha) => {
        const item = document.createElement('li');
        item.className = 'item-destaque';
        item.textContent = linha;
        lista.append(item);
    });
    secao.append(lista);
    return secao;
}

const tituloDoCaso = document.querySelector('.conteudo h2');

// Tira os painéis antigos e monta eles de novo com os dados atuais.
// Chamada uma vez no carregamento, e de novo toda vez que um suspeito é adicionado.
function renderizarResumo() {
    document.querySelectorAll('.resumo-caso, .destaque-suspeitos').forEach((painelAntigo) => {
        painelAntigo.remove();
    });

    const totalEvidencias = document.querySelectorAll('.evidencias li').length;
    const { soma, primeiraAlta } = calcularSomaEPrimeiraAlta(suspeitos);

    const painelResumo = montarResumoDoCaso(suspeitos, totalEvidencias, soma, primeiraAlta);
    painelResumo.setAttribute('aria-live', 'polite'); // leitor de tela avisa quando o conteúdo muda

    const painelDestaque = montarListaDestaque(suspeitos);

    if (tituloDoCaso) {
        tituloDoCaso.after(painelResumo);
        painelResumo.after(painelDestaque);
    }
}

renderizarResumo();

// Eventos

// (a) botão hambúrguer: alterna o menu e o aria-expanded, funciona com clique e com teclado
// (um <button> real já recebe Enter/Espaço do teclado sozinho, sem código extra)
const botaoHamburguer = document.querySelector('.menu-hamburguer');
const menuPrincipal = document.querySelector('.menu');

if (botaoHamburguer && menuPrincipal) {
    botaoHamburguer.addEventListener('click', () => {
        const vaiAbrir = botaoHamburguer.getAttribute('aria-expanded') !== 'true';
        botaoHamburguer.setAttribute('aria-expanded', String(vaiAbrir));
        botaoHamburguer.setAttribute('aria-label', vaiAbrir ? 'Fechar menu' : 'Abrir menu');
        menuPrincipal.classList.toggle('menu-aberto', vaiAbrir);
    });
}

// (b) delegação de eventos: UM listener no <ul>, não um em cada <li>
// funciona também pros suspeitos criados depois pelo formulário
const listaSuspeitosEl = document.querySelector('.suspeitos');

if (listaSuspeitosEl) {
    listaSuspeitosEl.addEventListener('click', (evento) => {
        const item = evento.target.closest('li');
        if (item) {
            item.classList.toggle('selecionado');
        }
    });
}

// (c) busca: filtra os suspeitos pelo nome digitado
const campoBusca = document.querySelector('#busca-suspeito');

if (campoBusca && listaSuspeitosEl) {
    campoBusca.addEventListener('input', () => {
        const termo = campoBusca.value.toLowerCase();
        listaSuspeitosEl.querySelectorAll('li').forEach((item) => {
            item.hidden = !item.textContent.toLowerCase().includes(termo);
        });
    });
}

// Formulário "Registrar suspeito": cria o novo item, acrescenta no array
// e manda o resumo se atualizar sozinho (item d)
const formSuspeito = document.querySelector('#novo-suspeito form');

if (formSuspeito && listaSuspeitosEl) {
    formSuspeito.addEventListener('submit', (evento) => {
        evento.preventDefault(); // não deixa a página recarregar

        const nome = document.querySelector('#nome-suspeito').value.trim();
        const nivel = Number(document.querySelector('#nivel-suspeito').value);
        const status = document.querySelector('#status-suspeito').value;

        if (!nome || !nivel) return; // campos obrigatórios vazios: não faz nada

        const novoSuspeito = { nome, nivel, status };
        suspeitos.push(novoSuspeito);

        listaSuspeitosEl.append(criarItemSuspeito(novoSuspeito));
        renderizarResumo();
        formSuspeito.reset();
    });
}
