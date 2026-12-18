/* =====================================================================
   CONFIGURAÇÃO — edite aqui. Campos vazios ("") ficam escondidos no site.
   ===================================================================== */
var CONFIG = {
  whatsapp: "5551993141899",          // só números, com DDI e DDD. Ex.: "5511999999999"
  telefone: "",          // Ex.: "(11) 3333-3333"
  email: "",             // Ex.: "contato@digilivro.com.br"
  cnpj: "",              // Ex.: "00.000.000/0001-00"
  endereco: "",          // Ex.: "Rua Exemplo, 123 - Centro - Cidade/UF"
  areaDoCliente: "",     // link da central do assinante
  segundaVia: ""         // link da 2ª via da fatura
};

/* Planos com benefícios: velocidade em Mbps. Deixe "" para não mostrar. */
var PLANOS = [
  { preco: "69,90",  velocidade: "100", faixa: "Leitura",     itens: ["ebook","audio"] },
  { preco: "79,90",  velocidade: "200", faixa: "Leitura",     itens: ["ebook","audio"] },
  { preco: "89,90",  velocidade: "300", faixa: "Leitura + Jornal", itens: ["ebook","audio","jornal"] },
  { preco: "99,90",  velocidade: "400", faixa: "Leitura + Jornal", itens: ["ebook","audio","jornal"], destaque: true },
  { preco: "109,90", velocidade: "500", faixa: "Leitura + Notícias", itens: ["ebook","audio","jornal","news"] },
  { preco: "119,90", velocidade: "600", faixa: "Leitura + Notícias", itens: ["ebook","audio","jornal","news"] },
  { preco: "129,90", velocidade: "700", faixa: "Completo",    itens: ["ebook","audio","jornal","news","musica"] },
  { preco: "149,90", velocidade: "800", faixa: "Completo",    itens: ["ebook","audio","jornal","news","musica"] },
  { preco: "199,90", velocidade: "900", faixa: "Completo",    itens: ["ebook","audio","jornal","news","musica"] },
  { preco: "249,90", velocidade: "1000", faixa: "Completo",    itens: ["ebook","audio","jornal","news","musica"] }
];

/* Planos SCM (somente internet), do menor para o maior valor. */
var PLANOS_SCM = [
  { preco: "39,99", velocidade: "100" },
  { preco: "46,92", velocidade: "200" },
  { preco: "49,99", velocidade: "300" },
  { preco: "56,92", velocidade: "400" },
  { preco: "60,21", velocidade: "500" },
  { preco: "64,96", velocidade: "600" },
  { preco: "70,21", velocidade: "700" },
  { preco: "84,96", velocidade: "800" },
  { preco: "134,96", velocidade: "900" },
  { preco: "184,96", velocidade: "1000" }
];

/* Produtos avulsos (faixa horizontal abaixo dos planos SCM). */
var PRODUTOS = [
  { nome: "Digilivro",   preco: "23,20", logo: "digi", texto: "Uma biblioteca inteira no seu bolso. E-books para ler no celular, no tablet ou no computador, quando e onde quiser." },
  { nome: "Jornal Z",    preco: "13,07", logo: "jz",   texto: "As notícias do dia direto na sua tela, para começar a manhã bem informado." },
  { nome: "Audiolivro",  preco: "6,71",  logo: "audio", texto: "Grandes histórias para ouvir no trânsito, na academia ou antes de dormir." },
  { nome: "Fonogramas",  preco: "15,25", logo: "yp",   texto: "Fonogramas musicais brasileiros YouPlay para tocar em casa, no carro e onde você estiver." },
  { nome: "Periódicos",  preco: "6,71",  logo: "news", texto: "Revistas e periódicos digitais em PDF para ler agora e guardar para depois." }
];
/* ===================================================================== */
