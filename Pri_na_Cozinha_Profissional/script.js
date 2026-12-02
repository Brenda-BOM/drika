// Dados das receitas: mantivemos as receitas originais do projeto.
const receitas = [
{
 id:1,
 nome:"feijoada",
 imagem: "img/feijoada.jpg",
 ingredientes:[ "500 g de feijão-preto","300 g de carne-seca", "200 g de linguiça calabresa","200 g de bacon", "2 folhas de louro","1 cebola picada", "3 dentes de alho", "Sal e pimenta a gosto"],
preparo: [
  "Deixe o feijão de molho por aproximadamente 8 horas.",
  "Dessalgue as carnes, quando necessário.",
  "Cozinhe o feijão com as folhas de louro.",
  "Acrescente as carnes picadas.",
  "Refogue a cebola e o alho e adicione à panela.",
  "Cozinhe até o feijão e as carnes ficarem macios.",
  "Sirva com arroz, couve refogada e farofa."
]
},
{
 id: 2,
 nome:"Moqueca de peixe",
 imagem:"img/moqueca.jpg",
 ingredientes: [
  "500 g de peixe em postas",
  "1 tomate picado",
  "1 cebola em rodelas",
  "1 pimentão em rodelas",
  "200 ml de leite de coco",
  "2 colheres de azeite de dendê",
  "Suco de 1 limão",
  "Coentro, sal e pimenta a gosto"
],
preparo: [
  "Tempere o peixe com limão, sal e pimenta.",
  "Faça camadas de cebola, tomate e pimentão em uma panela.",
  "Coloque as postas de peixe por cima.",
  "Acrescente o leite de coco e o azeite de dendê.",
  "Tampe e cozinhe em fogo baixo por cerca de 20 minutos.",
  "Finalize com coentro.",
  "Sirva com arroz branco."
]
},
{
id:3,
nome:"Pão de queijo mineiro",
imagem:"img/paodequeijo.jpg",
ingredientes: [
  "500 g de polvilho azedo",
  "250 ml de leite",
  "100 ml de óleo",
  "2 ovos",
  "200 g de queijo meia-cura ralado",
  "1 colher de chá de sal"
],

preparo: [
  "Ferva o leite com o óleo e o sal.",
  "Despeje a mistura sobre o polvilho e mexa.",
  "Espere esfriar um pouco.",
  "Acrescente os ovos e o queijo ralado.",
  "Misture até formar uma massa homogênea.",
  "Faça pequenas bolinhas.",
  "Asse em forno preaquecido a 180 °C por aproximadamente 25 minutos."
]
},
{
  id:4,
  nome:"Pudim de leite condensado",
  imagem:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrdUcD-7To9Ga6EHe71QH5__1Hgx8EL00s--TUHo-i1w&s=10",
  ingredientes: [
  "1 lata de leite condensado",
  "2 medidas da lata de leite",
  "3 ovos",
  "1 xícara de açúcar",
  "1/2 xícara de água"
],

preparo: [
  "Derreta o açúcar em uma panela até formar um caramelo.",
  "Acrescente a água cuidadosamente e mexa até dissolver.",
  "Espalhe a calda em uma forma de pudim.",
  "Bata o leite condensado, o leite e os ovos no liquidificador.",
  "Despeje a mistura na forma.",
  "Asse em banho-maria a 180 °C por aproximadamente 1 hora e 20 minutos.",
  "Espere esfriar, leve à geladeira por pelo menos 4 horas e desenforme."
]
},

{
 id:5,
 nome:"bobó de camarão",
 imagem:"https://guiadacozinha.com.br/wp-content/uploads/2018/05/Bobo-de-camarao.jpg",
 ingredientes:[
  "500 g de camarão limpo",
  "500 g de mandioca",
  "200 ml de leite de coco",
  "2 tomates picados",
  "1 cebola picada",
  "2 dentes de alho",
  "2 colheres de azeite de dendê",
  "Coentro, sal e pimenta a gosto"
 ],
 preparo:[
  "Cozinhe a mandioca até ficar bem macia.",
  "Amasse a mandioca até formar um creme.",
  "Refogue a cebola, o alho e os tomates.",
  "Acrescente os camarões e cozinhe por alguns minutos.",
  "Adicione o creme de mandioca e o leite de coco.",
  "Coloque o azeite de dendê e misture bem.",
  "Finalize com coentro e sirva quente."
 ]
},

{
 id:6,
 nome:"bolo de cenoura",
 imagem:"https://s2-receitas.glbimg.com/Xb6M08BY17vvfFO2CzWJgXCRbVU=/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_1f540e0b94d8437dbbc39d567a1dee68/internal_photos/bs/2021/9/N/bmnJNgR5G0K2QmEYFkPQ/bolo-de-cenoura-receita.jpg",
 ingredientes:[
  "3 cenouras médias",
  "3 ovos",
  "1 xícara de óleo",
  "2 xícaras de açúcar",
  "2 xícaras de farinha de trigo",
  "1 colher de fermento em pó",
  "1 lata de leite condensado",
  "3 colheres de chocolate em pó",
  "1 colher de manteiga"
 ],
 preparo:[
  "Bata no liquidificador as cenouras, os ovos e o óleo.",
  "Acrescente o açúcar e bata novamente.",
  "Coloque a mistura em uma tigela e adicione a farinha.",
  "Misture até ficar homogêneo e acrescente o fermento.",
  "Despeje em uma forma untada.",
  "Leve ao forno a 180 graus por aproximadamente 40 minutos.",
  "Para a cobertura, misture o leite condensado, o chocolate e a manteiga em uma panela.",
  "Mexa até engrossar e espalhe sobre o bolo."
 ]
},
{
 id:7,
 nome:"escondidinho de carne seca",
 imagem:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR011QRGtR3XrSKzKN-It-Q6KS5XevQaUatWRcMa3KGYl6tXePofnI-Qcg&s=10",
 ingredientes:[
  "500 g de carne-seca dessalgada e desfiada",
  "700 g de mandioca",
  "2 colheres de manteiga",
  "1/2 xícara de leite",
  "1 cebola picada",
  "2 dentes de alho",
  "200 g de queijo mussarela",
  "Sal a gosto"
 ],
 preparo:[
  "Cozinhe a mandioca até ficar bem macia.",
  "Amasse a mandioca e misture com a manteiga e o leite.",
  "Refogue a cebola e o alho em uma panela.",
  "Acrescente a carne-seca desfiada e misture.",
  "Em um refratário, coloque uma camada de purê de mandioca.",
  "Adicione a carne-seca e cubra com o restante do purê.",
  "Coloque o queijo por cima e leve ao forno até dourar."
 ]
},

{
 id:8,
 nome:"acarajé",
 imagem:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJsVGOI3zwOo-cEpPDIz0G8Y40Sj2MK2WN8uD0tmBSt6QZ9HyjGl1SkyY&s=10",
 ingredientes:[
  "500 g de feijão-fradinho",
  "1 cebola grande",
  "Sal a gosto",
  "Óleo de dendê para fritar",
  "Camarão seco para rechear",
  "Vatapá para acompanhar"
 ],
 preparo:[
  "Deixe o feijão de molho por algumas horas.",
  "Retire as cascas do feijão.",
  "Bata o feijão com a cebola até formar uma massa.",
  "Bata a massa até ficar leve e aerada.",
  "Modele os bolinhos com uma colher.",
  "Frite no azeite de dendê quente até dourar.",
  "Abra os bolinhos e recheie com vatapá e camarão seco."
 ]
},

{
 id:9,
 nome:"brigadeiro",
 imagem:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSuI1H-LRTaUNB-Pra8PTaAsKk73ldIqvmj3DgGWujnKh3fgFNS5shbv4Y&s=10",
 ingredientes:[
  "1 lata de leite condensado",
  "1 colher de manteiga",
  "4 colheres de chocolate em pó",
  "Chocolate granulado para decorar"
 ],
 preparo:[
  "Coloque o leite condensado em uma panela.",
  "Adicione a manteiga e o chocolate em pó.",
  "Misture bem antes de ligar o fogo.",
  "Cozinhe em fogo baixo, mexendo sempre.",
  "Continue mexendo até desgrudar do fundo da panela.",
  "Espere esfriar.",
  "Faça bolinhas e passe no chocolate granulado."
 ]
}
];

const grade = document.getElementById("recipeGrid");
const campoBusca = document.getElementById("searchInput");
const modal = document.getElementById("recipeModal");
const favoritosSalvos = () => {
  try { return JSON.parse(localStorage.getItem("priFavoritos") || "[]"); }
  catch (erro) { return []; }
};
let favoritos = favoritosSalvos();
let filtroAtual = "todas";

function categoriaDaReceita(receita) {
  return [4, 6, 9].includes(receita.id) ? "doce" : "salgado";
}

function escaparHTML(texto) {
  return String(texto).replace(/[&<>"']/g, caractere => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[caractere]));
}

function mostrarReceitas() {
  if (!grade) return;
  const busca = campoBusca ? campoBusca.value.trim().toLocaleLowerCase("pt-BR") : "";
  const filtradas = receitas.filter(receita => {
    const nome = receita.nome.toLocaleLowerCase("pt-BR");
    const combinaBusca = nome.includes(busca);
    const combinaCategoria = filtroAtual === "todas" || categoriaDaReceita(receita) === filtroAtual;
    const combinaFavorito = filtroAtual !== "favoritos" || favoritos.includes(receita.id);
    return combinaBusca && combinaCategoria && combinaFavorito;
  });

  grade.innerHTML = filtradas.map(receita => `
    <article class="cartao-receita">
      <div class="cartao-imagem">
        <img src="${escaparHTML(receita.imagem)}" alt="${escaparHTML(receita.nome)}" loading="lazy" onerror="this.src='img/logo.png';this.style.objectFit='contain';this.style.padding='35px'">
        <span class="categoria">${categoriaDaReceita(receita) === "doce" ? "DOCE" : "RECEITA SALGADA"}</span>
        <button class="favorito ${favoritos.includes(receita.id) ? "ativo" : ""}" type="button" data-favorito="${receita.id}" aria-label="${favoritos.includes(receita.id) ? "Remover dos favoritos" : "Adicionar aos favoritos"}" aria-pressed="${favoritos.includes(receita.id)}">${favoritos.includes(receita.id) ? "♥" : "♡"}</button>
      </div>
      <div class="cartao-corpo"><h3>${escaparHTML(receita.nome)}</h3><p>Uma delícia para preparar em casa e compartilhar com quem você ama.</p>
        <div class="cartao-rodape"><span class="tempo">♡ Feita com carinho</span><button class="ver-receita" type="button" data-receita="${receita.id}">Ver receita →</button></div>
      </div>
    </article>`).join("");

  const semResultados = document.getElementById("semResultados");
  if (semResultados) semResultados.hidden = filtradas.length > 0;
}

function alternarFavorito(id) {
  favoritos = favoritos.includes(id) ? favoritos.filter(item => item !== id) : [...favoritos, id];
  try { localStorage.setItem("priFavoritos", JSON.stringify(favoritos)); } catch (erro) {}
  mostrarReceitas();
}

function abrirReceita(id) {
  const receita = receitas.find(item => item.id === id);
  if (!receita || !modal) return;
  document.getElementById("modalImg").src = receita.imagem;
  document.getElementById("modalImg").alt = receita.nome;
  document.getElementById("modalTitle").textContent = receita.nome;
  document.getElementById("modalDescricao").textContent = "Prepare com calma, aproveite cada etapa e compartilhe o resultado!";
  document.getElementById("modalIngredients").innerHTML = receita.ingredientes.map(item => `<li>${escaparHTML(item)}</li>`).join("");
  document.getElementById("modalInstructions").innerHTML = receita.preparo.map(item => `<li>${escaparHTML(item)}</li>`).join("");
  modal.showModal();
}

if (grade) {
  mostrarReceitas();
  if (campoBusca) campoBusca.addEventListener("input", mostrarReceitas);
  document.querySelectorAll(".filtro").forEach(botao => {
    botao.addEventListener("click", () => {
      document.querySelectorAll(".filtro").forEach(item => item.classList.remove("ativo"));
      botao.classList.add("ativo");
      filtroAtual = botao.dataset.filtro;
      mostrarReceitas();
    });
  });
  grade.addEventListener("click", evento => {
    const botaoFavorito = evento.target.closest("[data-favorito]");
    const botaoReceita = evento.target.closest("[data-receita]");
    if (botaoFavorito) alternarFavorito(Number(botaoFavorito.dataset.favorito));
    if (botaoReceita) abrirReceita(Number(botaoReceita.dataset.receita));
  });
}

const fecharModal = document.getElementById("closeModal");
if (fecharModal && modal) fecharModal.addEventListener("click", () => modal.close());
if (modal) {
  modal.addEventListener("click", evento => {
    if (evento.target === modal) modal.close();
  });
}
const imprimir = document.getElementById("printRecipe");
if (imprimir) imprimir.addEventListener("click", () => window.print());

// Menu responsivo para celulares e tablets.
const menuToggle = document.getElementById("menuToggle");
const navegacao = document.getElementById("navegacao");
if (menuToggle && navegacao) {
  menuToggle.addEventListener("click", () => {
    const aberto = navegacao.classList.toggle("aberto");
    menuToggle.setAttribute("aria-expanded", String(aberto));
    menuToggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    menuToggle.textContent = aberto ? "×" : "☰";
  });
}

// Formulário demonstrativo: valida os campos e confirma no navegador.
const formulario = document.getElementById("formContato");
if (formulario) {
  formulario.addEventListener("submit", evento => {
    evento.preventDefault();
    if (!formulario.reportValidity()) return;
    const nome = document.getElementById("nome").value.trim();
    document.getElementById("retornoForm").textContent = `Obrigada, ${nome}! Sua mensagem foi registrada nesta demonstração.`;
    formulario.reset();
  });
}

const ano = document.getElementById("ano");
if (ano) ano.textContent = new Date().getFullYear();
