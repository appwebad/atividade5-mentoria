/*
  Arquivo: script.js
  Função: regras da aplicação, renderização dos testes, cálculo dos resultados
  e desenho do gráfico em canvas.

  Estrutura do arquivo:
  1) Base de dados dos testes
  2) Inicialização da interface
  3) Funções de cálculo
  4) Funções de renderização
  5) Funções auxiliares e eventos
*/

// -----------------------------------------------------------------------------
// 1) BASE DE DADOS DOS TESTES
// -----------------------------------------------------------------------------
const tests = [
  {
    id: 'teste1',
    numero: 'TESTE 01',
    nome: 'À Prova de Balas',
    perguntaFinal: 'Você tem tendência a ser À Prova de Balas?',
    itens: [
      'Eu sou um dos principais fatores do sucesso e dos feitos realizados pelas equipes das quais participo.',
      'Você dificilmente encontrará alguém que tenha um desempenho tão bom quanto o seu.',
      'Quando tenho uma ideia nova, levo-a adiante e não peço conselhos aos demais para decidir o melhor rumo.',
      'Não me preocupo muito que as outras pessoas pensam ou sentem com relação a mim.',
      'Algumas pessoas às vezes me acham arrogante, mas eu simplesmente digo as coisas como são.',
      'Eu realmente acredito nos meus palpites, mesmo quando os fatos não os confirmam.',
      'Não é raro as pessoas me dizerem que parece que não dou ouvidos a elas.',
      'Quando é preciso admitir a culpa, aceito parte dela, mas enfatizo as falhas das outras pessoas.',
      'Quando entro em discordância com alguém, raramente paro e reflito de forma objetiva ou pergunto à outra pessoa exatamente de que forma contribuí para o conflito.',
      'Às vezes assumo um jeito de superioridade ao expressar minhas opiniões.'
    ]
  },
  {
    id: 'teste2',
    numero: 'TESTE 02',
    nome: 'Ostra',
    perguntaFinal: 'Você tem tendência a ser Ostra?',
    itens: [
      'Se cometo um erro ou desaponto alguém, tenho dificuldade em superar isso.',
      'Há muita gente mais talentosa do que eu.',
      'O que as outras pessoas pensam de mim é muito importante.',
      'Sou tímido e reservado. Conhecer pessoas novas é difícil para mim.',
      'Cedo facilmente perante pessoas de personalidade forte.',
      'Quando alguém me faz um elogio, me sinto constrangido em agradecer, então tendo a desconversar.',
      'Ao deparar com uma situação nova, não sei bem como proceder sem a orientação de alguém.',
      'Às vezes internalizo pequenas frustrações e, um dia, desabafo todas de uma vez.',
      'Nem sempre expresso minhas opiniões, pois provavelmente outra pessoa já teve a mesma ideia.',
      'O conflito me desgasta muito, então costumo evitá-lo – às vezes faço isso não dizendo o que realmente penso.'
    ]
  },
  {
    id: 'teste3',
    numero: 'TESTE 03',
    nome: 'Docinho de Coco',
    perguntaFinal: 'Você tem tendência a ser Docinho de Coco?',
    itens: [
      'Acredito que, com o tempo, as pessoas vão acabar corrigindo os próprios erros.',
      'Se alguém do trabalho está meio deprimido ou precisa de ajuda, tende a me procurar.',
      'É mais importante ajudar alguém que está com problemas do que terminar uma tarefa no trabalho.',
      'Às vezes, falo o que a outra pessoa quer ouvir, em vez de dizer o que estou pensando.',
      'Para mim, é difícil ser uma pessoa rígida e que impõe disciplina.',
      'Os sentimentos das pessoas são extremamente importantes para mim e, por isso, às vezes eu as tiro das encrencas em que elas mesmas se meteram.',
      'Tenho muita dificuldade em dizer não às pessoas.',
      'Todos os dias estou sobrecarregado pelas responsabilidades que assumo.',
      'Eu teria dificuldade em dizer algo que pudesse magoar outra pessoa, mesmo se fosse muito necessário dizê-lo.'
    ]
  },
  {
    id: 'teste4',
    numero: 'TESTE 04',
    nome: 'Crítico',
    perguntaFinal: 'Você tem tendência a ser Crítico?',
    itens: [
      'Eu reparo em coisas que não estão certas ou do jeito que deveriam.',
      'O sarcasmo é um estilo de humor com o qual me identifico.',
      'Com frequência, as outras pessoas não atingem o alto padrão que eu espero.',
      'As pessoas não parecem ficar genuinamente entusiasmadas nem felizes em me ver.',
      'Fico facilmente frustrado se não consigo dos outros o que quero do jeito que quero.',
      'Pessoas que me conhecem bem já me acusaram de ser cético.',
      'Não estou reclamando. Só estou indicando os problemas que precisam ser resolvidos.',
      'Tenho fama de dar opiniões sem que ninguém peça.',
      'Não dou a nota máxima, porque sempre é possível melhorar.',
      'Costumo reparar nos defeitos das outras pessoas.'
    ]
  },
  {
    id: 'teste5',
    numero: 'TESTE 05',
    nome: 'Iceberg',
    perguntaFinal: 'Você tem tendência a ser Iceberg?',
    itens: [
      'As pessoas podem e devem resolver os seus próprios problemas.',
      'Em geral, eu filtro os telefonemas e só ligo de volta se for importante.',
      'Os outros dizem que eu não sou dos mais afetuosos.',
      'Eu não elogio as pessoas tanto quanto os demais.',
      'Eu me fecho mais quando estou perto de pessoas com as quais não me sinto muito à vontade.',
      'Demonstrar comportamentos afáveis me deixa constrangido, mesmo entre pessoas mais próximas.',
      'Eu raramente penso no que poderia fazer por outra pessoa.',
      'Em geral, não faço questão de cumprimentar as pessoas, sobretudo as estranhas.',
      'Não é raro me perguntarem o que estou pensando, pois sou fechado.',
      'Não é responsabilidade minha ajudar os outros a terem orgulho de si próprios.'
    ]
  },
  {
    id: 'teste6',
    numero: 'TESTE 06',
    nome: 'Catatônico',
    perguntaFinal: 'Você tem tendência a ser Catatônico?',
    itens: [
      'As pessoas vivem me dizendo que sou “encostado”.',
      'No trabalho, é melhor se alguém me monitorar e me ajudar a estabelecer prazos.',
      'Acho que trabalho muito melhor sob pressão. Por esse motivo, no início de um projeto, não me empenho tanto quanto deveria.',
      'Eu acho que as pessoas que se dedicam muito ao trabalho não sabem aproveitar a vida.',
      'Eu não sou promovido com muita frequência.',
      'É muito importante curtir a vida.',
      'Eu não posso ser caracterizado como uma pessoa intensa e motivada.',
      'Se alguém me cobrar, posso cumprir com o que for pedido, mas raramente tenho iniciativa própria.',
      'Eu aproveito o horário de trabalho para resolver várias questões pessoais.',
      'Eu não tenho uma ideia muito clara do que sou capaz de fazer nem de para onde estou indo.'
    ]
  },
  {
    id: 'teste7',
    numero: 'TESTE 07',
    nome: 'Rolo Compressor',
    perguntaFinal: 'Você tem tendência a ser um Rolo Compressor?',
    itens: [
      'Muitas vezes, eu completo as frases de outras pessoas.',
      'Quando discordo dos demais, não vejo problema em interrompê-los para corrigi-los.',
      'Eu me sinto à vontade liderando um grupo grande e com frequência tomo iniciativa.',
      'Por ser determinado, eu chego mais longe do que os demais.',
      'Eu me sinto à vontade em discussões acaloradas.',
      'Quando outros estão falando, eu já estou pensando no que dizer a seguir e esperando a oportunidade de convencê-los a pensar da mesma forma que eu.',
      'Talvez eu seja insistente e até cabeça-dura, mas em geral estou certo.',
      'Se eu estou no comando, não gosto que as pessoas peguem no meu pé, cada um deve se ater ao seu papel.',
      'As pessoas dizem que sou teimoso, mas tenho apenas opiniões categóricas.',
      'Os indivíduos mais fracos não deveriam estar em posições de gerência.'
    ]
  },
  {
    id: 'teste8',
    numero: 'TESTE 08',
    nome: 'Tartaruga',
    perguntaFinal: 'Você tem tendência a ser uma Tartaruga?',
    itens: [
      'Mudanças e incertezas me deixam nervoso.',
      'Eu me lembro de ocasiões em que resisti a alguma mudança que, depois, concluí ser uma alternativa melhor.',
      'O caminho mais seguro é aquele testado e aprovado. Por que correr riscos desnecessários?',
      'Os objetos têm um lugar certo e não gosto quando as pessoas são descuidadas com elas.',
      'Quando encontro algo que me agrada, costumo adotá-lo como hábito.',
      'Quando devo tomar outro rumo, preciso de tempo para me sentir à vontade.',
      'Quando me apresentam ideias novas, minha primeira reação é pensar nos motivos pelos quais elas não vão dar certo.',
      'Às vezes sou visto como teimoso, pois reluto em mergulhar de cabeça nos novos planos traçados por outras pessoas.',
      'Eu gosto muito de ter uma rotina estável.',
      'Eu gosto de planejar meus dias, meus projetos e até minhas férias, e não gosto que depois as pessoas os modifiquem.'
    ]
  },
  {
    id: 'teste9',
    numero: 'TESTE 09',
    nome: 'Vulcão',
    perguntaFinal: 'Você tem tendência a ser um Vulcão?',
    itens: [
      'Quando estou tenso e sob pressão, minha frustração fica evidente.',
      'Vigor e força são maneiras eficazes de lidar com as pessoas.',
      'Eu tenho muita determinação para vencer e nunca jogo para perder.',
      'Se me provocarem demais, fico furioso.',
      'Tenho dificuldade em dizer “desculpe” e definitivamente não gosto de ser obrigado a falar.',
      'Eu digo o que penso de forma aberta e discreta. O que as pessoas acham disso é problema delas.',
      'Se alguém me provocar, é claro que vou reagir.',
      'Quando me encontro em uma situação de competição, eu a levo muito a sério.',
      'Se você não consegue fazer a sua parte, é melhor sair do time.',
      'Há certas coisas que eu não aceito ouvir.'
    ]
  },
  {
    id: 'teste10',
    numero: 'TESTE 10',
    nome: 'Rápido no Gatilho',
    perguntaFinal: 'Você tem tendência a ser Rápido no Gatilho?',
    itens: [
      'Eu adoro experimentar coisas novas.',
      'Para me realizar, eu preciso fazer algo criativo.',
      'Tenho tendência a abandonar projetos ou relacionamentos que apresentam dificuldades.',
      'Acho complicado monitorar minhas finanças, por causa das minhas compras impulsivas, do meu consumismo ou da minha falta de planejamento.',
      'Trabalhar em um ambiente mundano e rotineiro é emocionalmente desgastante.',
      'Se eu perco o interesse, tenho dificuldade em continuar desempenhando uma tarefa.',
      'Sou espontâneo e fico facilmente entediado com coisas repetitivas.',
      'Minha natureza impulsiva é motivo de conflito nos meus relacionamentos.',
      'Sou bom para começar projetos e atividades, mas não costumo chegar ao fim da maioria deles.',
      'Não preciso pensar a fundo em uma ideia; os detalhes costumam se resolver depois.'
    ]
  }
];

// -----------------------------------------------------------------------------
// 2) INICIALIZAÇÃO DA INTERFACE
// -----------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  renderTests();
  bindEvents();
  limparGrafico();
});

function bindEvents() {
  // Botões principais da interface.
  document.getElementById('btnCalcular').addEventListener('click', calcularResultados);
  document.getElementById('btnResultados').addEventListener('click', rolarParaResultado);
  document.getElementById('btnLimpar').addEventListener('click', limparFormulario);
  document.getElementById('btnImprimir').addEventListener('click', () => window.print());

  // Ao redimensionar, o gráfico é redesenhado para manter a proporção.
  window.addEventListener('resize', () => {
    const tbody = document.getElementById('resultsTableBody');
    const calculado = tbody && !tbody.textContent.includes('Nenhum resultado calculado ainda.');

    if (calculado) {
      desenharGrafico(obterResultados());
    } else {
      limparGrafico();
    }
  });
}

// -----------------------------------------------------------------------------
// 3) FUNÇÕES DE CÁLCULO
// -----------------------------------------------------------------------------
function obterResultados() {
  return tests.map((test) => {
    const marcados = document.querySelectorAll(`input[data-test="${test.id}"]:checked`).length;

    return {
      ...test,
      pontos: marcados,
      nivel: classificarNivel(marcados)
    };
  });
}

function classificarNivel(valor) {
  if (valor <= 3) return 'Baixa tendência';
  if (valor <= 6) return 'Atenção moderada';
  return 'Tendência mais provável';
}

function calcularResultados() {
  const resultados = obterResultados();
  const ordenados = [...resultados].sort((a, b) => b.pontos - a.pontos);
  const principal = ordenados[0];
  const segunda = ordenados[1];

  renderTabelaResultados(resultados);
  renderResumoResultados(principal, segunda);
  desenharGrafico(resultados);
  rolarParaResultado();
}

// -----------------------------------------------------------------------------
// 4) FUNÇÕES DE RENDERIZAÇÃO
// -----------------------------------------------------------------------------
function renderTests() {
  const container = document.getElementById('testsContainer');

  container.innerHTML = tests
    .map((test) => `
      <section class="card test-card" id="${test.id}">
        <div class="test-header">
          <div>
            <h2>
              ${test.nome}
              <span class="test-number">${test.numero}</span>
            </h2>
            <div class="instruction">
              Entre os sintomas a seguir, marque os que você identificar em si mesmo e some quantos marcou.
            </div>
          </div>

          <div class="badge">
            Pontuação: <span id="score-${test.id}">0</span> / ${test.itens.length}
          </div>
        </div>

        <div class="question-list">
          ${test.itens
            .map(
              (item, itemIndex) => `
                <label class="question-item">
                  <input
                    type="checkbox"
                    data-test="${test.id}"
                    data-index="${itemIndex}"
                  />
                  <span>${item}</span>
                </label>
              `
            )
            .join('')}
        </div>

        <div class="scale">
          <strong>${test.perguntaFinal}</strong><br />
          Marque a seguir seu valor total na escala de tendência:
          <strong>0 a ${test.itens.length}</strong><br />
          <em>Tendência menos provável &nbsp;&nbsp;→&nbsp;&nbsp; Tendência mais provável</em>
        </div>
      </section>
    `)
    .join('');

  // Após criar os checkboxes dinamicamente, registramos os eventos de mudança.
  document.querySelectorAll('#testsContainer input[type="checkbox"]').forEach((checkbox) => {
    checkbox.addEventListener('change', atualizarParcial);
  });

  atualizarParcial();
}

function atualizarParcial() {
  const resultados = obterResultados();

  resultados.forEach((item) => {
    const marcador = document.getElementById(`score-${item.id}`);
    if (marcador) marcador.textContent = item.pontos;
  });

  renderMiniScores(resultados);
}

function renderMiniScores(resultados) {
  const box = document.getElementById('miniScores');
  const ordenados = [...resultados].sort((a, b) => b.pontos - a.pontos);

  box.innerHTML = ordenados
    .map(
      (item) => `
        <div class="score-row">
          <span>${item.nome}</span>
          <strong>${item.pontos}</strong>
        </div>
      `
    )
    .join('');
}

function renderTabelaResultados(resultados) {
  const tbody = document.getElementById('resultsTableBody');

  tbody.innerHTML = resultados
    .map(
      (item) => `
        <tr>
          <td>${item.numero}</td>
          <td>${item.nome}</td>
          <td>${item.pontos}</td>
          <td>${item.nivel}</td>
        </tr>
      `
    )
    .join('');
}

function renderResumoResultados(principal, segunda) {
  const summary = document.getElementById('summaryText');

  summary.innerHTML = `
    <strong>Principal tendência identificada:</strong> ${principal.nome} (${principal.pontos} ponto(s)).<br>
    <strong>Segunda tendência:</strong> ${segunda.nome} (${segunda.pontos} ponto(s)).<br>
    Interpretação rápida: quanto maior a pontuação, maior a probabilidade de essa limitação estar impactando suas atitudes, decisões e relacionamentos.
  `;
}

// -----------------------------------------------------------------------------
// 5) FUNÇÕES AUXILIARES E EVENTOS
// -----------------------------------------------------------------------------
function rolarParaResultado() {
  document.getElementById('resultados').scrollIntoView({ behavior: 'smooth' });
}

function limparFormulario() {
  const confirmar = window.confirm('Deseja realmente limpar todas as respostas do formulário?');
  if (!confirmar) return;

  document.getElementById('avaliacaoForm').reset();
  document.getElementById('summaryText').innerHTML =
    'Clique em <strong>Calcular resultados</strong> para visualizar sua principal tendência e o comparativo completo.';
  document.getElementById('resultsTableBody').innerHTML =
    '<tr><td colspan="4">Nenhum resultado calculado ainda.</td></tr>';

  atualizarParcial();
  limparGrafico();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function limparGrafico() {
  const canvas = document.getElementById('chart');
  const ctx = canvas.getContext('2d');

  // Garante que transformações anteriores não afetem um novo desenho.
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#6b7280';
  ctx.font = '16px Arial';
  ctx.fillText('O gráfico será exibido após o cálculo dos resultados.', 20, 40);
}

function desenharGrafico(resultados) {
  const canvas = document.getElementById('chart');
  const ctx = canvas.getContext('2d');

  // Tamanho visual do canvas na tela.
  const displayWidth = canvas.clientWidth || 560;
  const displayHeight = canvas.clientHeight || 520;
  const dpr = window.devicePixelRatio || 1;

  // Ajusta resolução para telas comuns e telas retina.
  canvas.width = displayWidth * dpr;
  canvas.height = displayHeight * dpr;

  // Reseta a matriz de transformação antes de aplicar a escala.
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, displayWidth, displayHeight);

  const margin = { top: 20, right: 20, bottom: 40, left: 140 };
  const chartWidth = displayWidth - margin.left - margin.right;
  const chartHeight = displayHeight - margin.top - margin.bottom;
  const barGap = 12;
  const barHeight = (chartHeight - (resultados.length - 1) * barGap) / resultados.length;
  const maxValue = 10;

  // Estilo base dos textos e linhas do gráfico.
  ctx.font = '13px Arial';
  ctx.fillStyle = '#1f2937';
  ctx.strokeStyle = '#dbe3ee';
  ctx.lineWidth = 1;

  // Desenha grade vertical da escala.
  for (let i = 0; i <= maxValue; i += 1) {
    const x = margin.left + (chartWidth / maxValue) * i;

    ctx.beginPath();
    ctx.moveTo(x, margin.top);
    ctx.lineTo(x, margin.top + chartHeight);
    ctx.stroke();

    ctx.fillStyle = '#6b7280';
    ctx.fillText(String(i), i === maxValue ? x - 8 : x + 2, margin.top + chartHeight + 18);
  }

  // Desenha cada barra horizontal com cor baseada no nível.
  resultados.forEach((item, index) => {
    const y = margin.top + index * (barHeight + barGap);
    const width = (item.pontos / maxValue) * chartWidth;
    const color = item.pontos >= 7 ? '#ef4444' : item.pontos >= 4 ? '#f59e0b' : '#10b981';

    ctx.fillStyle = '#24324a';
    ctx.fillText(item.nome, 10, y + barHeight / 2 + 5);

    ctx.fillStyle = color;
    ctx.fillRect(margin.left, y, width, barHeight);

    ctx.fillStyle = '#111827';
    ctx.fillText(`${item.pontos} pt`, margin.left + width + 8, y + barHeight / 2 + 5);
  });
}
