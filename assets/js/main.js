var LOGO = { digi: "assets/img/logo-digilivro.png", audio: "assets/img/logo-audiolivros.png", jz: "assets/img/logo-jornalz.png", news: "assets/img/logo-news-pdf.png", yp: "assets/img/logo-youplay-jr.png" };
var LOGO_ALT = { digi: "Digilivro", audio: "Audiolivros by DigiLivro", jz: "JornalZ", news: "Periódicos em PDF by JornalZ", yp: "YouPlay Jr." };
/* Para onde cada logo leva (abre em nova aba). */
var LOGO_LINK = { digi: "https://www.digilivro.com.br", audio: "https://www.digilivro.com.br", jz: "https://www.jornalz.com.br", news: "https://periodico.jornalz.com.br", yp: "https://jr.youplay.com.br/login" };
function logoTag(k, cls){
  var img = '<img src="'+LOGO[k]+'" alt="'+LOGO_ALT[k]+'">';
  return LOGO_LINK[k] ? '<a class="'+cls+'" href="'+LOGO_LINK[k]+'" target="_blank" rel="noopener">'+img+'</a>' : '<span class="'+cls+'">'+img+'</span>';
}
var ITENS = {
  ebook:  { nome: "E-books Digilivro", logo: "digi" },
  audio:  { nome: "Audiolivros Digilivro", logo: "audio" },
  jornal: { nome: "JornalZ", logo: "jz" },
  news:   { nome: "Periódicos em PDF", logo: "news" },
  musica: { nome: "YouPlay Jr.", logo: "yp" }
};

function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]; }); }
function linkContratar(texto){
  return CONFIG.whatsapp ? "https://wa.me/" + CONFIG.whatsapp.replace(/\D/g,"") + "?text=" + encodeURIComponent(texto) : "#atendimento";
}
function check(cor){ return '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="'+cor+'" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>'; }
function partes(preco){ var p = preco.split(","); return '<span class="rs">R$</span><span class="valor">'+esc(p[0])+'<span style="font-size:.55em">,'+esc(p[1])+'</span></span><span class="mes">/mês</span>'; }
function ponto(){ return '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" fill="#4A5D4C"/></svg>'; }
function vel(v){ return v ? '<div class="vel">'+esc(v)+'<small> Mbps</small></div>' : ''; }

function montarPlanos(){
  var html = PLANOS.map(function(p){
    var cor = p.destaque ? "#8FE09A" : "#1E7A2E";
    var logos = [], vistos = {};
    var lista = ['<li>'+check(cor)+'Internet 100% fibra óptica</li>'];
    p.itens.forEach(function(k){
      var it = ITENS[k]; lista.push('<li>'+check(cor)+esc(it.nome)+'</li>');
      if(!vistos[it.logo]){ vistos[it.logo]=1;
        logos.push(logoTag(it.logo, it.logo==="yp"?"yp":"")); }
    });
    var tags = p.itens.join(" ");
    var nome = p.velocidade ? p.velocidade+" Mbps (R$ "+p.preco+")" : "de R$ "+p.preco;
    return '<article class="plano'+(p.destaque?' destaque':'')+'" data-itens="'+tags+'">'+
      (p.destaque?'<span class="selo">RECOMENDADO</span>':'')+
      '<span class="faixa">'+esc(p.faixa)+'</span>'+ vel(p.velocidade) +
      '<div class="preco">'+partes(p.preco)+'</div>'+
      '<ul class="inclui">'+lista.join("")+'</ul>'+
      '<div class="logos">'+logos.join("")+'</div>'+
      '<a class="btn '+(p.destaque?'btn-verde':'btn-contorno')+'" href="'+linkContratar("Olá! Quero contratar o plano "+nome+" da Digilivro Provedor.")+'" target="_blank" rel="noopener">Contratar</a>'+
    '</article>';
  }).join("");
  document.getElementById("grade-planos").innerHTML = html;
}

function montarSCM(){
  document.getElementById("grade-scm").innerHTML = PLANOS_SCM.map(function(p){
    var nome = p.velocidade ? "SCM "+p.velocidade+" Mbps (R$ "+p.preco+")" : "SCM de R$ "+p.preco;
    var c = "#1E7A2E";
    return '<article class="plano"><span class="faixa">Plano SCM</span>'+vel(p.velocidade)+
      '<div class="preco">'+partes(p.preco)+'</div>'+
      '<ul class="inclui">'+
        '<li>'+check(c)+'Suporte Básico</li>'+
        '<li>'+check(c)+'Sem Roteador</li>'+
        '<li>'+check(c)+'Instalação R$ 1.999,00</li>'+
      '</ul>'+
      '<a class="btn btn-contorno" style="margin-top:auto" href="'+linkContratar("Olá! Quero contratar o plano "+nome+" da Digilivro Provedor.")+'" target="_blank" rel="noopener">Contratar</a></article>';
  }).join("");
}

function filtros(){
  var botoes = document.querySelectorAll(".filtros button");
  botoes.forEach(function(b){
    b.addEventListener("click", function(){
      botoes.forEach(function(x){ x.setAttribute("aria-pressed", x===b ? "true" : "false"); });
      var f = b.getAttribute("data-filtro");
      document.querySelectorAll("#grade-planos .plano").forEach(function(c){
        c.hidden = !(f==="todos" || c.getAttribute("data-itens").split(" ").indexOf(f) >= 0);
      });
    });
  });
}

function rodape(){
  function mostra(id, html){ var el = document.getElementById(id); if(el && html){ el.innerHTML = html; el.hidden = false; } }
  if(CONFIG.cnpj) mostra("f-cnpj", "CNPJ " + esc(CONFIG.cnpj));
  if(CONFIG.endereco) mostra("f-endereco", esc(CONFIG.endereco));
  if(CONFIG.whatsapp){
    var n = CONFIG.whatsapp.replace(/\D/g,"");
    mostra("f-zap", '<a href="https://wa.me/'+n+'" target="_blank" rel="noopener">WhatsApp</a>');
    var z = document.getElementById("botao-zap"); z.href = "https://wa.me/"+n; z.target="_blank"; z.rel="noopener"; z.hidden = false;
  }
  if(CONFIG.telefone) mostra("f-tel", 'Telefone: <a href="tel:'+CONFIG.telefone.replace(/\D/g,"")+'">'+esc(CONFIG.telefone)+'</a>');
  if(CONFIG.email) mostra("f-email", '<a href="mailto:'+esc(CONFIG.email)+'">'+esc(CONFIG.email)+'</a>');
  if(CONFIG.areaDoCliente){
    mostra("f-cliente", '<a href="'+esc(CONFIG.areaDoCliente)+'" target="_blank" rel="noopener">Área do cliente</a>');
    var c = document.getElementById("link-cliente"); c.href = CONFIG.areaDoCliente; c.target = "_blank"; c.rel = "noopener";
  }
  if(CONFIG.segundaVia) mostra("f-fatura", '<a href="'+esc(CONFIG.segundaVia)+'" target="_blank" rel="noopener">2ª via da fatura</a>');
  if(CONFIG.whatsapp||CONFIG.telefone||CONFIG.email) document.getElementById("col-atend").hidden = false;
  document.getElementById("ano").textContent = new Date().getFullYear();
}

function montarProdutos(){
  var trilho = document.getElementById("trilho-produtos");
  trilho.innerHTML = PRODUTOS.map(function(p){
    return '<article class="produto">'+
      logoTag(p.logo, "marca-p"+(p.logo==="yp"?" yp":""))+
      '<h3>'+esc(p.nome)+'</h3>'+
      '<p>'+esc(p.texto)+'</p>'+
      '<div class="preco">'+partes(p.preco)+'</div>'+
      '<a class="btn btn-verde" href="'+linkContratar("Olá! Quero adquirir o produto "+p.nome+" (R$ "+p.preco+"/mês) da Digilivro.")+'" target="_blank" rel="noopener">Adquirir</a>'+
    '</article>';
  }).join("");
  var ant = document.getElementById("prod-ant"), prox = document.getElementById("prod-prox");
  function passo(){ var c = trilho.querySelector(".produto"); return c ? c.getBoundingClientRect().width + 20 : 240; }
  function suave(){ return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"; }
  function mover(d){ trilho.scrollBy({ left: d * passo(), behavior: suave() }); }
  function estado(){
    var max = trilho.scrollWidth - trilho.clientWidth - 2;
    ant.disabled = trilho.scrollLeft <= 2; prox.disabled = trilho.scrollLeft >= max;
    document.querySelector(".setas").hidden = max <= 0;
  }
  ant.addEventListener("click", function(){ mover(-1); });
  prox.addEventListener("click", function(){ mover(1); });
  trilho.addEventListener("keydown", function(e){
    if(e.key==="ArrowRight"){ e.preventDefault(); mover(1); }
    if(e.key==="ArrowLeft"){ e.preventDefault(); mover(-1); }
  });
  trilho.addEventListener("scroll", estado, { passive: true });
  window.addEventListener("resize", estado);
  estado();
}

montarPlanos(); montarSCM(); montarProdutos(); filtros(); rodape();
