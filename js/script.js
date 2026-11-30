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

const itensSuspeitos = document.querySelectorAll('.suspeitos li');

// guarda os dados de todos os suspeitos ANTES de mexer no HTML deles
// (senão o selo que a gente cria depois entraria no textContent também)
const suspeitos = Array.from(itensSuspeitos, lerSuspeito);

// Planejamento:
// Tema: nível de suspeita dos suspeitos do caso
// Entrada: array "suspeitos" (nome, nivel, status), lido do HTML
// Processamento: soma os níveis com for...of (acumulador) e procura, com while,
//                o primeiro suspeito de nível 3 (suspeita alta)
// Saída: duas variáveis usadas depois no painel de resumo da página

// for...of com acumulador: soma o nível de todos os suspeitos
let somaNiveis = 0;
for (const suspeito of suspeitos) {
    somaNiveis += suspeito.nivel;
}

// while: procura o primeiro suspeito de nível 3, parando assim que encontra
let indice = 0;
let primeiraSuspeitaAlta = null;
while (indice < suspeitos.length && !primeiraSuspeitaAlta) {
    if (suspeitos[indice].nivel === 3) {
        primeiraSuspeitaAlta = suspeitos[indice];
    }
    indice++;
}

// Para cada suspeito, cria um selinho com o ícone do status + a etiqueta de nível
itensSuspeitos.forEach((item, i) => {
    const suspeito = suspeitos[i];
    const etiqueta = classificarNivel(suspeito.nivel);

    const selo = document.createElement('span');
    selo.className = 'selo-nivel ' + CLASSE_DO_NIVEL[etiqueta];
    selo.textContent = `${iconeDoStatus(suspeito.status)} ${etiqueta}`;
    selo.title = formatarResumoSuspeito(suspeito); // dica ao passar o mouse

    item.append(selo);
});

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

const totalEvidencias = document.querySelectorAll('.evidencias li').length;
const tituloDoCaso = document.querySelector('.conteudo h2');

// só monta o painel se o título existir, pra não quebrar em outra página
if (tituloDoCaso) {
    tituloDoCaso.after(montarResumoDoCaso(suspeitos, totalEvidencias, somaNiveis, primeiraSuspeitaAlta));
}
