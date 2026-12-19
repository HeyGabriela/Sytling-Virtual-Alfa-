const acervoInicial = [
  { id: 1, nome: "Camiseta Branca", tipo: "Blusa", cor: "Branco", ocasiao: "Casual" },
  { id: 2, nome: "Calça Jeans", tipo: "Calça", cor: "Azul", ocasiao: "Casual" },
  { id: 3, nome: "Tênis Preto", tipo: "Calçado", cor: "Preto", ocasiao: "Dia a dia" }
];

const looksSalvos = [
  { id: 1, titulo: "LOOK CASUAL", itens: ["Blusa", "Calça", "Calçado"] }
];

const avisosAba = {
  montar: {
    titulo: "Montar Look",
    texto: "A tela de composição de looks estará disponível em breve."
  },
  semana: {
    titulo: "Planejar Semana",
    texto: "A grade semanal para agendamento dos looks salvos estará disponível em breve."
  },
  backup: {
    titulo: "Backup de Dados",
    texto: "A exportação e importação em arquivo JSON estarão disponíveis em breve."
  }
};

let abaAtual = "acervo";
let filtros = { tipo: "Todas", cor: "Todas", ocasiao: "Todas" };

function navegar(aba) {
  abaAtual = aba;
  document.querySelectorAll(".aba").forEach(botao => {
    botao.classList.toggle("ativa", botao.dataset.aba === aba);
  });
  desenharTela();
}

function mudarFiltro(campo, valor) {
  filtros[campo] = valor;
  desenharTela();
}

function limparFiltros() {
  filtros = { tipo: "Todas", cor: "Todas", ocasiao: "Todas" };
  desenharTela();
}

function pecasFiltradas() {
  return acervoInicial.filter(peca => {
    const bateTipo = filtros.tipo === "Todas" || peca.tipo === filtros.tipo;
    const bateCor = filtros.cor === "Todas" || peca.cor === filtros.cor;
    const bateOcasiao = filtros.ocasiao === "Todas" || peca.ocasiao === filtros.ocasiao;
    return bateTipo && bateCor && bateOcasiao;
  });
}

function montarAcervo() {
  const itens = pecasFiltradas();
  const cartoes = itens.map(peca => `
    <article class="cartao-peca">
      <div>
        <div class="caixa-sem-foto">[${peca.tipo.toUpperCase()}]</div>
        <h3 class="nome-peca">${peca.nome}</h3>
        <p class="info-peca">Categoria: ${peca.tipo}</p>
        <p class="info-peca">Cor: ${peca.cor}</p>
        <p class="info-peca">Ocasião: ${peca.ocasiao}</p>
      </div>
    </article>
  `).join("");

  return `
    <section class="bloco">
      <h2 class="titulo-bloco">ACERVO</h2>
      <p class="subtitulo-bloco">Cadastro, organização e consulta das peças do guarda-roupa</p>

      <div class="barra-filtros">
        <div class="campos-filtro">
          <select class="seletor" aria-label="Filtrar por categoria" onchange="mudarFiltro('tipo', this.value)">
            <option value="Todas" ${filtros.tipo === "Todas" ? "selected" : ""}>FILTRAR CATEGORIA: TODAS</option>
            <option value="Blusa" ${filtros.tipo === "Blusa" ? "selected" : ""}>CATEGORIA: BLUSA</option>
            <option value="Calça" ${filtros.tipo === "Calça" ? "selected" : ""}>CATEGORIA: CALÇA</option>
            <option value="Calçado" ${filtros.tipo === "Calçado" ? "selected" : ""}>CATEGORIA: CALÇADO</option>
          </select>

          <select class="seletor" aria-label="Filtrar por cor" onchange="mudarFiltro('cor', this.value)">
            <option value="Todas" ${filtros.cor === "Todas" ? "selected" : ""}>COR: TODAS</option>
            <option value="Branco" ${filtros.cor === "Branco" ? "selected" : ""}>COR: BRANCO</option>
            <option value="Azul" ${filtros.cor === "Azul" ? "selected" : ""}>COR: AZUL</option>
            <option value="Preto" ${filtros.cor === "Preto" ? "selected" : ""}>COR: PRETO</option>
          </select>

          <select class="seletor" aria-label="Filtrar por ocasião" onchange="mudarFiltro('ocasiao', this.value)">
            <option value="Todas" ${filtros.ocasiao === "Todas" ? "selected" : ""}>OCASIÃO: TODAS</option>
            <option value="Casual" ${filtros.ocasiao === "Casual" ? "selected" : ""}>OCASIÃO: CASUAL</option>
            <option value="Dia a dia" ${filtros.ocasiao === "Dia a dia" ? "selected" : ""}>OCASIÃO: DIA A DIA</option>
          </select>
        </div>

        <button class="botao" type="button" onclick="limparFiltros()">LIMPAR FILTROS</button>
      </div>

      <div class="grade-pecas">
        ${cartoes}
        <div class="cartao-adicionar" aria-disabled="true">
          <div class="mais">+</div>
          <p class="titulo-adicionar">CADASTRAR NOVA PEÇA</p>
          <small>Em breve</small>
        </div>
      </div>
    </section>
  `;
}

function montarLooks() {
  const lista = looksSalvos.map(look => `
    <article class="cartao-look">
      <div class="previa-look">
        <span>PRÉVIA DO LOOK</span>
        <strong>${look.itens.join(" + ")}</strong>
      </div>
      <div>
        <h3 class="nome-look">${look.titulo}</h3>
        <p class="resumo-look">${look.itens.length} peças selecionadas (${look.itens.join(" + ")})</p>
        <div class="acoes-look">
          <button class="botao" type="button" disabled>Exportar como Imagem</button>
          <button class="botao" type="button" disabled>Excluir</button>
        </div>
      </div>
    </article>
  `).join("");

  return `
    <section class="bloco">
      <h2 class="titulo-bloco">MEUS LOOKS SALVOS</h2>
      <p class="subtitulo-bloco">Combinações registradas no seu guarda-roupa</p>
      ${lista}
      <div class="voltar-area">
        <button class="botao" type="button" onclick="navegar('acervo')">← Voltar ao Guarda-Roupa</button>
      </div>
    </section>
  `;
}

function montarAviso(aviso) {
  return `
    <section class="bloco">
      <div class="caixa-aviso">
        <h3>${aviso.titulo}</h3>
        <p>${aviso.texto}</p>
        <button class="botao" type="button" onclick="navegar('acervo')">← Voltar ao Guarda-Roupa</button>
      </div>
    </section>
  `;
}

function desenharTela() {
  const alvo = document.getElementById("conteudo");
  if (abaAtual === "acervo") {
    alvo.innerHTML = montarAcervo();
  } else if (abaAtual === "looks") {
    alvo.innerHTML = montarLooks();
  } else if (avisosAba[abaAtual]) {
    alvo.innerHTML = montarAviso(avisosAba[abaAtual]);
  }
}

desenharTela();
