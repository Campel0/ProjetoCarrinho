// Variáveis globais
const usuarios = [{usuario: "admin", senha: "1234"}];
const produtos = [
  {codigo: 1, nome: "Notebook", preco: 3500},
  {codigo: 2, nome: "Mouse", preco: 80},
  {codigo: 3, nome: "Teclado", preco: 150},
  {codigo: 4, nome: "Monitor", preco: 1200}
];
let carrinho = [];
let usuarioLogado = null;

// Função Login
function login() {
  const user = document.getElementById("usuario").value;
  const pass = document.getElementById("senha").value;
  const msg = document.getElementById("loginMsg");

  const encontrado = usuarios.find(u => u.usuario === user && u.senha === pass);
  if(encontrado) {
    usuarioLogado = user;
    document.getElementById("loginSection").classList.add("hidden");
    document.getElementById("appSection").classList.remove("hidden");
    msg.innerHTML = "";

    // Atualiza mensagem de boas-vindas
    document.getElementById("boasVindas").textContent = `Bem-vindo, ${usuarioLogado}!`;
  } else {
    msg.innerHTML = "<div class='msg erro'>Usuário ou senha incorretos!</div>";
  }
}

// Função Logout
function logout() {
  usuarioLogado = null;
  carrinho = []; // limpa o carrinho ao sair
  document.getElementById("appSection").classList.add("hidden");
  document.getElementById("loginSection").classList.remove("hidden");
  document.getElementById("usuario").value = "";
  document.getElementById("senha").value = "";
  document.getElementById("resultadoBusca").innerHTML = "";
  document.getElementById("carrinho").innerHTML = "";
  document.getElementById("resumoCompra").innerHTML = "";
  document.getElementById("boasVindas").textContent = "Bem-vindo!";
}

// Função Buscar Produto
function buscarProduto() {
  const termo = document.getElementById("busca").value.toLowerCase();
  const resultado = document.getElementById("resultadoBusca");
  const filtrados = produtos.filter(p => p.nome.toLowerCase().includes(termo));

  if(filtrados.length === 0) {
    resultado.innerHTML = "<div class='msg erro'>Produto não encontrado.</div>";
    return;
  }

  resultado.innerHTML = "<ul>" + filtrados.map(p =>
    `<li>${p.nome} - R$ ${p.preco.toFixed(2)} 
      <button onclick="adicionarProduto(${p.codigo})">Adicionar</button>
    </li>`
  ).join("") + "</ul>";
}

// Função Adicionar Produto ao Carrinho
function adicionarProduto(codigo) {
  const produto = produtos.find(p => p.codigo === codigo);
  const item = carrinho.find(i => i.codigo === codigo);

  if(item) {
    item.quantidade++;
  } else {
    carrinho.push({...produto, quantidade: 1});
  }

  listarCarrinho();
}

// Função Remover Produto do Carrinho
function removerProduto(codigo) {
  carrinho = carrinho.filter(i => i.codigo !== codigo);
  listarCarrinho();
}

// Função Listar Carrinho
function listarCarrinho() {
  const divCarrinho = document.getElementById("carrinho");

  if(carrinho.length === 0) {
    divCarrinho.innerHTML = "<div class='msg'>Carrinho vazio.</div>";
    return;
  }

  let html = "<ul>";
  carrinho.forEach(item => {
    html += `<li>${item.nome} - Qtd: ${item.quantidade} - Total: R$ ${(item.quantidade * item.preco).toFixed(2)}
             <button onclick="removerProduto(${item.codigo})">Remover</button></li>`;
  });
  html += "</ul>";

  divCarrinho.innerHTML = html;
}

// Função Finalizar Compra
function finalizarCompra() {
  if(carrinho.length === 0) {
    document.getElementById("resumoCompra").innerHTML = "<div class='msg erro'>Carrinho vazio!</div>";
    return;
  }

  let total = carrinho.reduce((soma, item) => soma + (item.preco * item.quantidade), 0);
  let resumo = `<h3>Resumo da Compra (${usuarioLogado}):</h3><ul>`;
  carrinho.forEach(item => {
    resumo += `<li>${item.nome} - ${item.quantidade}x - R$ ${(item.quantidade * item.preco).toFixed(2)}</li>`;
  });
  resumo += `</ul><strong>Total: R$ ${total.toFixed(2)}</strong>`;

  document.getElementById("resumoCompra").innerHTML = resumo;
}
