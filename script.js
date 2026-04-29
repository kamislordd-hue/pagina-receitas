// ════════════════════════════════════════
// RECEITAS BRASILEIRAS DA KAMILY
// ════════════════════════════════════════
const receitas = [
  {
    id: 1, emoji: "🥞", nome: "Panqueca Fofinha",
    cat: "cafe", catLabel: "☕ Café da manhã",
    desc: "Panquecas macias e douradas do jeito brasileiro — com leite e manteiga.",
    tempo: "20 min", porcoes: "8 unid.", dificuldade: "Fácil",
    ingredientes: [
      { nome: "Farinha de trigo",  qtd: "1 xícara",    pct: 80 },
      { nome: "Leite integral",    qtd: "1 xícara",    pct: 80 },
      { nome: "Ovos",              qtd: "2 unidades",  pct: 60 },
      { nome: "Manteiga",          qtd: "1 col. sopa", pct: 30 },
      { nome: "Açúcar",            qtd: "2 col. sopa", pct: 40 },
      { nome: "Fermento",          qtd: "1 col. chá",  pct: 15 },
    ],
    passos: [
      "Misture a farinha, açúcar e fermento numa tigela.",
      "Adicione os ovos, leite e manteiga derretida.",
      "Mexa até a massa ficar lisinha, sem bater demais.",
      "Aqueça uma frigideira antiaderente em fogo médio.",
      "Despeje uma concha de massa e espere as bolhinhas.",
      "Vire e deixe dourar por mais 1 minuto.",
      "Sirva com mel, geleia ou Nutella — o que o coração mandar! 💕",
    ],
  },
  {
    id: 2, emoji: "🍚", nome: "Arroz Soltinho Perfeito",
    cat: "almoco", catLabel: "🍽️ Almoço",
    desc: "O clássico arroz brasileiro do dia a dia — soltinho, com alho e cebola.",
    tempo: "30 min", porcoes: "4 porções", dificuldade: "Fácil",
    ingredientes: [
      { nome: "Arroz agulhinha",   qtd: "2 xícaras",   pct: 100 },
      { nome: "Água quente",       qtd: "3 xícaras",   pct: 90  },
      { nome: "Alho picado",       qtd: "3 dentes",    pct: 35  },
      { nome: "Óleo",              qtd: "2 col. sopa", pct: 25  },
      { nome: "Cebola picada",     qtd: "1/2 unidade", pct: 30  },
      { nome: "Sal",               qtd: "a gosto",     pct: 10  },
    ],
    passos: [
      "Lave o arroz até a água ficar quase transparente.",
      "Aqueça o óleo e doure o alho e a cebola.",
      "Adicione o arroz e refogue por 2 minutos.",
      "Coloque a água quente e o sal, misture.",
      "Tampe e cozinhe em fogo baixo por 15 minutos.",
      "Desligue e deixe descansar 5 minutos tampado.",
      "Solte com garfo e sirva!",
    ],
  },
  {
    id: 3, emoji: "🍰", nome: "Bolo de Cenoura com Brigadeiro",
    cat: "sobremesa", catLabel: "🍰 Sobremesa",
    desc: "O bolo mais amado do Brasil — fofo por dentro, cobertura de brigadeiro de chocolate.",
    tempo: "55 min", porcoes: "10 fatias", dificuldade: "Médio",
    ingredientes: [
      { nome: "Cenoura",           qtd: "3 médias",    pct: 85  },
      { nome: "Farinha de trigo",  qtd: "2 xícaras",   pct: 100 },
      { nome: "Açúcar",            qtd: "2 xícaras",   pct: 100 },
      { nome: "Ovos",              qtd: "3 unidades",  pct: 55  },
      { nome: "Óleo",              qtd: "1 xícara",    pct: 70  },
      { nome: "Fermento",          qtd: "1 col. sopa", pct: 15  },
      { nome: "Leite condensado",  qtd: "1 lata",      pct: 90  },
      { nome: "Cacau em pó",       qtd: "4 col. sopa", pct: 40  },
    ],
    passos: [
      "Bata no liquidificador a cenoura, ovos e óleo.",
      "Numa tigela, misture a farinha, açúcar e fermento.",
      "Junte o líquido ao seco e misture delicadamente.",
      "Asse em forma untada a 180°C por 35-40 minutos.",
      "Para a cobertura: misture leite condensado, cacau e manteiga.",
      "Leve ao fogo mexendo sempre até engrossar.",
      "Despeje sobre o bolo morno. Lindo e delicioso! 🌸",
    ],
  },
  {
    id: 4, emoji: "🥤", nome: "Vitamina de Banana",
    cat: "bebida", catLabel: "🥤 Bebida",
    desc: "A vitamina clássica brasileira — cremosa, gelada e irresistível.",
    tempo: "5 min", porcoes: "2 copos", dificuldade: "Fácil",
    ingredientes: [
      { nome: "Banana nanica",     qtd: "2 unidades",  pct: 90  },
      { nome: "Leite gelado",      qtd: "1 copo",      pct: 80  },
      { nome: "Mel ou açúcar",     qtd: "1 col. sopa", pct: 20  },
      { nome: "Aveia",             qtd: "2 col. sopa", pct: 30  },
      { nome: "Canela",            qtd: "1 pitada",    pct: 10  },
    ],
    passos: [
      "Congele as bananas descascadas por pelo menos 2h.",
      "Bata todos os ingredientes no liquidificador.",
      "Bata até ficar bem cremoso e homogêneo.",
      "Prove e ajuste o mel se necessário.",
      "Sirva gelado com uma pitada de canela por cima! 💕",
    ],
  },
  {
    id: 5, emoji: "🍮", nome: "Pudim de Leite Condensado",
    cat: "sobremesa", catLabel: "🍰 Sobremesa",
    desc: "O rei das sobremesas brasileiras — lisinho, dourado e simplesmente perfeito.",
    tempo: "1h 20min", porcoes: "8 fatias", dificuldade: "Médio",
    ingredientes: [
      { nome: "Leite condensado",  qtd: "1 lata",      pct: 100 },
      { nome: "Leite integral",    qtd: "2 xícaras",   pct: 85  },
      { nome: "Ovos",              qtd: "3 inteiros",  pct: 55  },
      { nome: "Açúcar (calda)",    qtd: "1 xícara",    pct: 65  },
      { nome: "Água (calda)",      qtd: "1/2 xícara",  pct: 35  },
    ],
    passos: [
      "Derreta o açúcar até caramelizar dourado.",
      "Adicione a água quente com cuidado — cuidado com respingos!",
      "Despeje a calda na forma e reserve.",
      "Bata no liquidificador o leite condensado, leite e ovos.",
      "Despeje na forma sobre a calda.",
      "Asse em banho-maria a 180°C por 1 hora.",
      "Geladeira por 4h e desenforme com cuidado. Perfeito! 🌸",
    ],
  },
  {
    id: 6, emoji: "🥪", nome: "Misto Quente Especial",
    cat: "lanche", catLabel: "🥪 Lanche",
    desc: "O lanche mais gostoso da vida — crocante por fora, derretido por dentro.",
    tempo: "10 min", porcoes: "1 porção", dificuldade: "Fácil",
    ingredientes: [
      { nome: "Pão de forma",      qtd: "2 fatias",    pct: 80  },
      { nome: "Queijo muçarela",   qtd: "2 fatias",    pct: 70  },
      { nome: "Presunto",          qtd: "2 fatias",    pct: 60  },
      { nome: "Manteiga",          qtd: "1 col. chá",  pct: 20  },
      { nome: "Orégano",           qtd: "1 pitada",    pct: 10  },
    ],
    passos: [
      "Passe manteiga nos dois lados do pão.",
      "Monte com presunto, queijo e orégano.",
      "Leve à sanduicheira ou frigideira.",
      "Pressione bem e deixe dourar.",
      "Vire e toste o outro lado.",
      "Sirva quentinho com suco gelado! 💕",
    ],
  },
  {
    id: 7, emoji: "🍹", nome: "Limonada Suíça",
    cat: "bebida", catLabel: "🥤 Bebida",
    desc: "A bebida mais refrescante do Brasil — cremosa, azedinha e perfeita para o calor.",
    tempo: "5 min", porcoes: "4 copos", dificuldade: "Fácil",
    ingredientes: [
      { nome: "Limões",            qtd: "4 unidades",  pct: 90  },
      { nome: "Água gelada",       qtd: "400ml",       pct: 85  },
      { nome: "Leite condensado",  qtd: "1/2 lata",    pct: 70  },
      { nome: "Creme de leite",    qtd: "1 cx (200ml)",pct: 60  },
      { nome: "Gelo",              qtd: "bastante",    pct: 100 },
    ],
    passos: [
      "Corte os limões com casca em pedaços.",
      "Bata no liquidificador com água e gelo.",
      "Coe para tirar o bagaço.",
      "Volte ao liquidificador com leite condensado e creme de leite.",
      "Bata por 30 segundos — não bata muito para não amargar!",
      "Sirva imediatamente com muito gelo. Delícia! 🌸",
    ],
  },
  {
    id: 8, emoji: "🫘", nome: "Feijão Carioca da Vovó",
    cat: "almoco", catLabel: "🍽️ Almoço",
    desc: "O feijão cremoso de todo dia — temperado com alho, cebola e muito amor.",
    tempo: "1h", porcoes: "6 porções", dificuldade: "Médio",
    ingredientes: [
      { nome: "Feijão carioca",    qtd: "2 xícaras",   pct: 100 },
      { nome: "Bacon",             qtd: "100g",        pct: 45  },
      { nome: "Alho",              qtd: "4 dentes",    pct: 35  },
      { nome: "Cebola",            qtd: "1 unidade",   pct: 40  },
      { nome: "Louro",             qtd: "2 folhas",    pct: 10  },
      { nome: "Sal e pimenta",     qtd: "a gosto",     pct: 10  },
    ],
    passos: [
      "Deixe o feijão de molho por 4h ou de um dia para o outro.",
      "Cozinhe na pressão por 25 minutos.",
      "Frite o bacon até dourar e reserve.",
      "No mesmo óleo refogue alho e cebola.",
      "Adicione parte do feijão amassado para engrossar.",
      "Junte tudo, o louro, o bacon e ajuste o sal.",
      "Sirva com arroz, farofa e couve! 💕",
    ],
  },
];

// ── Elementos ──
const grid        = document.getElementById("grid");
const buscaInput  = document.getElementById("busca");
const contador    = document.getElementById("contador");
const vazio       = document.getElementById("vazio");
const modal       = document.getElementById("modal");
const modalCorpo  = document.getElementById("modal-corpo");
const modalBg     = document.getElementById("modal-bg");
const modalFechar = document.getElementById("modal-fechar");

let catAtual = "todas";
let buscaAtual = "";

document.getElementById("n-receitas").textContent = receitas.length;
render();

// Filtros
document.querySelectorAll(".fil").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".fil").forEach((b) => b.classList.remove("ativo"));
    btn.classList.add("ativo");
    catAtual = btn.dataset.cat;
    render();
  });
});

// Busca
buscaInput.addEventListener("input", () => {
  buscaAtual = buscaInput.value.toLowerCase();
  render();
});

// Fechar modal
modalFechar.addEventListener("click", fecharModal);
modalBg.addEventListener("click", fecharModal);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") fecharModal(); });

function fecharModal() {
  modal.classList.add("oculto");
  document.body.style.overflow = "";
}

// ════════════════════════════════════════
// Renderizar cards
// ════════════════════════════════════════
function render() {
  const filtradas = receitas.filter((r) => {
    const matchCat   = catAtual === "todas" || r.cat === catAtual;
    const matchBusca = r.nome.toLowerCase().includes(buscaAtual) ||
                       r.desc.toLowerCase().includes(buscaAtual);
    return matchCat && matchBusca;
  });

  grid.innerHTML = "";

  if (filtradas.length === 0) {
    vazio.classList.remove("oculto");
    contador.textContent = "";
    return;
  }

  vazio.classList.add("oculto");
  contador.textContent = `${filtradas.length} receita${filtradas.length !== 1 ? "s" : ""} 🌸`;

  filtradas.forEach((r, idx) => {
    const top3 = r.ingredientes.slice(0, 3);
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.cat = r.cat;
    card.style.animationDelay = `${idx * 60}ms`;

    card.innerHTML = `
      <div class="card-topo">
        <span class="card-emoji">${r.emoji}</span>
        <span class="cat-badge">${r.catLabel}</span>
      </div>
      <div class="card-body">
        <h3 class="card-titulo">${r.nome}</h3>
        <p class="card-desc">${r.desc}</p>
        <div class="chips">
          <span class="chip">⏱ ${r.tempo}</span>
          <span class="chip">👥 ${r.porcoes}</span>
          <span class="chip">⭐ ${r.dificuldade}</span>
        </div>
        <div class="ing-preview">
          <span class="ing-label">Ingredientes principais</span>
          <div class="ing-bars">
            ${top3.map((ing) => `
              <div class="ing-row">
                <span class="ing-nome">${ing.nome}</span>
                <div class="ing-track">
                  <div class="ing-fill" data-pct="${ing.pct}"></div>
                </div>
                <span class="ing-pct">${ing.pct}%</span>
              </div>
            `).join("")}
          </div>
        </div>
        <button class="card-btn">Ver receita completa 🌸</button>
      </div>
    `;

    card.querySelector(".card-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      abrirModal(r);
    });
    card.addEventListener("click", () => abrirModal(r));
    grid.appendChild(card);
  });

  setTimeout(() => {
    document.querySelectorAll(".ing-fill").forEach((bar) => {
      bar.style.width = bar.dataset.pct + "%";
    });
  }, 100);
}

// ════════════════════════════════════════
// Abrir modal
// ════════════════════════════════════════
function abrirModal(r) {
  const ingHTML = r.ingredientes.map((ing) => `
    <div class="m-ing-row">
      <div class="m-ing-top">
        <span class="m-ing-nome">${ing.nome}</span>
        <span class="m-ing-qtd">${ing.qtd} · ${ing.pct}%</span>
      </div>
      <div class="m-ing-track">
        <div class="m-ing-fill" data-pct="${ing.pct}"></div>
      </div>
    </div>
  `).join("");

  const passosHTML = r.passos.map((p, i) => `
    <div class="m-passo">
      <div class="m-passo-num">${i + 1}</div>
      <p>${p}</p>
    </div>
  `).join("");

  modalCorpo.innerHTML = `
    <span class="m-emoji">${r.emoji}</span>
    <h2 class="m-titulo">${r.nome}</h2>
    <span class="m-cat">${r.catLabel}</span>
    <div class="m-chips">
      <span>⏱ ${r.tempo}</span>
      <span>👥 ${r.porcoes}</span>
      <span>⭐ ${r.dificuldade}</span>
    </div>
    <div class="m-section">
      <h4>Ingredientes</h4>
      <div class="m-ing-list">${ingHTML}</div>
    </div>
    <div class="m-section">
      <h4>Modo de preparo</h4>
      <div class="m-passos">${passosHTML}</div>
    </div>
  `;

  modal.classList.remove("oculto");
  document.body.style.overflow = "hidden";

  setTimeout(() => {
    modalCorpo.querySelectorAll(".m-ing-fill").forEach((bar) => {
      bar.style.width = bar.dataset.pct + "%";
    });
  }, 150);
}