/* Proposta no app demo — I.N.A.T
   No último dia da demonstração (3º dia) o app pergunta "Gostou do app?".
   Se a pessoa tocar em "Quero saber mais", abre a proposta (benefícios, comparação
   com o mercado e preços) com botão para o WhatsApp da Ina.
   Como usar em qualquer app (uma linha antes de </body>):
   <script charset="utf-8" src="https://ina-rgb.github.io/projetos/proposta/proposta.js" data-app-id="capilar"></script>
   Só aparece na demonstração (quando existe a data "inat-fim-<app>-demo" no celular).
   Para ver na hora (teste da Ina): abra o app com ?proposta=1 antes do #demo-plus.
   PREÇOS E TEXTOS: mude só aqui embaixo, em APPS. Vale para todos os apps de uma vez. */
(function () {
  var INA_WA = "5547996141235";
  var ASSIN = "Mais praticidade. Mais organização. Mais tempo para o que realmente importa.";

  var APPS = {
    capilar: {
      nome: "Agenda Capilar",
      beneficios: [
        "✂️ Ficha de cada cliente com <b>histórico químico</b> e <b>fórmula da cor</b>",
        "📅 <b>Cronograma capilar</b> e <b>lembrete de retorno</b>: a cliente volta na hora certa",
        "📝 Campos que <b>você mesma cria</b> na ficha",
        "💰 Financeiro conferido, com pacotes e remarcação fácil",
        "🎨 Com o <b>seu nome, sua cor e sua logo</b>",
        "🤝 Suporte direto comigo, e não com uma central"
      ],
      mercado: "Os sistemas conhecidos de salão cobram de <b>R$ 33 a R$ 150 por mês</b>, são iguais para todo mundo e vários cobram à parte o WhatsApp, a nota fiscal e as agendas extras.",
      precos: [
        { t: "Mensal", v: "R$ 62/mês" },
        { t: "Anual à vista", v: "R$ 620", obs: "2 meses de graça" },
        { t: "Personalização (nome, cor e logo)", v: "R$ 170, uma vez", obs: "grátis no plano anual 🎁" }
      ],
      fecho: "Uma única cliente a mais por mês, que volta por causa do lembrete, já paga o app."
    },
    faxina: {
      nome: "Minha Faxina",
      beneficios: [
        "🏠 Cada casa cadastrada com as preferências da cliente",
        "📅 Sua agenda da semana num olhar só",
        "📦 Controle dos pacotes: quantas faxinas faltam",
        "💰 Quem já pagou e quem está devendo",
        "👍 Palavras simples e botões grandes",
        "🤝 Suporte direto comigo"
      ],
      mercado: "Os apps de diarista que existem servem para <b>achar cliente</b>. Nenhum organiza a <b>sua</b> rotina e o <b>seu</b> dinheiro. Este foi feito para isso.",
      precos: [
        { t: "Mensal", v: "R$ 35/mês", obs: "custa como 1 hora de faxina por mês" },
        { t: "Anual", v: "R$ 350", obs: "2 meses de graça" },
        { t: "Personalização (nome, cor e logo)", v: "R$ 107, uma vez", obs: "grátis no plano anual 🎁" }
      ],
      fecho: "Organizada, você não esquece cobrança nenhuma e ganha tempo para mais clientes."
    },
    delicatto: {
      nome: "App de Banho & Tosa",
      beneficios: [
        "🐶 Ficha de cada pet com fotos, cuidados e histórico",
        "📅 Agenda do dia e da semana num olhar só",
        "📦 Pacotes e pagamentos controlados",
        "📝 Ficha de cliente nova pelo WhatsApp: o pet entra sozinho no cadastro",
        "🎨 Com o <b>nome, a cor e a logo do seu pet shop</b>",
        "🤝 Suporte direto comigo"
      ],
      mercado: "Os apps simples de agenda para pet shop custam de <b>R$ 29 a R$ 99 por mês</b> e os sistemas grandes de <b>R$ 157 a R$ 220</b>. Nenhum deles vem com a marca do seu pet shop.",
      precos: [],
      fecho: "Me chame que eu monto uma proposta para o tamanho do seu pet shop."
    },
    beleza: {
      nome: "Agenda de Beleza",
      beneficios: [
        "💅 Agenda com pacotes e remarcação fácil quando a cliente desmarca",
        "💰 Financeiro detalhado por serviço, sem erro",
        "📝 Ficha de cada cliente",
        "🎨 Com o <b>seu nome, sua cor e sua logo</b>",
        "🤝 Suporte direto comigo"
      ],
      mercado: "Os sistemas conhecidos de beleza cobram de <b>R$ 33 a R$ 150 por mês</b> e são iguais para todo mundo.",
      precos: [],
      fecho: "Me chame que eu monto uma proposta para você."
    }
  };

  var tag = document.currentScript;
  if (!tag) return;
  var appId = tag.getAttribute("data-app-id") || "";
  var cfg = APPS[appId];
  if (!cfg) return;
  var nome = tag.getAttribute("data-app-nome") || cfg.nome;

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function hoje() { return new Date().toLocaleDateString("en-CA"); }

  var forcar = new URLSearchParams(location.search).get("proposta") === "1";
  var fim = lsGet(tag.getAttribute("data-fim-key") || ("inat-fim-" + appId + "-demo"));
  var chaveVisto = "inat-prop-" + appId + "-visto";

  function waIna(t) { return "https://wa.me/" + INA_WA + "?text=" + encodeURIComponent(t); }
  function corApp() {
    var c = "";
    try { c = getComputedStyle(document.documentElement).getPropertyValue("--c").trim(); } catch (e) {}
    return c || "#2c6e57";
  }

  var css = ""
    + ".inp-bg{position:fixed;inset:0;background:rgba(20,20,20,.5);display:flex;align-items:flex-end;justify-content:center;z-index:99998;font:16px/1.45 system-ui,-apple-system,Segoe UI,sans-serif}"
    + ".inp{background:#fff;color:#1d1d1d;width:100%;max-width:480px;border-radius:22px 22px 0 0;padding:22px 18px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -6px 30px rgba(0,0,0,.25);max-height:92vh;overflow:auto}"
    + "@media(min-width:560px){.inp-bg{align-items:center}.inp{border-radius:22px}}"
    + ".inp h2{font-size:22px;margin:0 0 6px;text-align:center}.inp p{margin:0 0 14px;color:#444}"
    + ".inp .c{text-align:center}.inp .big{font-size:46px;text-align:center;margin-bottom:4px}"
    + ".inp ul{list-style:none;padding:0;margin:0 0 14px}.inp li{padding:8px 0;border-bottom:1px solid #eee}"
    + ".inp h3{font-size:17px;margin:16px 0 8px}"
    + ".inp .box{background:#f6f4ef;border-radius:14px;padding:12px 14px;margin-bottom:12px}"
    + ".inp .pr{display:flex;justify-content:space-between;gap:10px;align-items:baseline;padding:8px 0;border-bottom:1px dashed #ddd}"
    + ".inp .pr:last-child{border-bottom:0}.inp .pr b{font-size:18px;white-space:nowrap}.inp .pr small{display:block;color:#666}"
    + ".inp a.b,.inp button{display:block;width:100%;box-sizing:border-box;text-align:center;text-decoration:none;font:inherit;font-weight:700;font-size:17px;border-radius:14px;min-height:52px;padding:13px;margin-top:10px;cursor:pointer;border:2px solid var(--inp-c);background:var(--inp-c);color:#fff}"
    + ".inp a.wa{background:#1f9d55;border-color:#1f9d55}"
    + ".inp button.l{background:#fff;color:var(--inp-c)}.inp button.n{background:transparent;border-color:transparent;color:#777;font-weight:500}"
    + ".inp .assin{text-align:center;font-style:italic;color:#777;font-size:14px;margin:16px 0 0}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var bg = null;
  function fechar() { if (bg) { bg.remove(); bg = null; } }
  function abrir(html) {
    fechar();
    bg = document.createElement("div");
    bg.className = "inp-bg";
    bg.style.setProperty("--inp-c", corApp());
    bg.innerHTML = '<div class="inp" role="dialog" aria-modal="true">' + html + "</div>";
    bg.addEventListener("click", function (e) {
      var b = e.target.closest("[data-p]");
      if (!b) return;
      var acao = b.getAttribute("data-p");
      if (acao === "mais") telaProposta();
      if (acao === "nao") { lsSet(chaveVisto, hoje()); fechar(); }
      if (acao === "fechar") fechar();
    });
    document.body.appendChild(bg);
  }

  function telaPergunta() {
    abrir('<div class="big">💛</div><h2>Gostou do app?</h2>'
      + '<p class="c">' + (fim && hoje() > fim ? "Sua demonstração do <b>" + nome + "</b> terminou." : "Você está no último dia da demonstração do <b>" + nome + "</b>.") + " Quer ter o seu, só seu, com o seu nome?</p>"
      + '<button data-p="mais">Quero saber mais</button>'
      + '<button class="n" data-p="nao">Agora não</button>');
  }

  function telaProposta() {
    lsSet(chaveVisto, hoje());
    var h = '<h2>' + nome + '</h2><p class="c">Só seu, com o seu nome 💛</p>'
      + "<h3>O que vem no seu app</h3><ul>" + cfg.beneficios.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>"
      + "<h3>Comparando com o mercado</h3><p>" + cfg.mercado + "</p>";
    if (cfg.precos.length) {
      h += '<h3>Seu investimento</h3><div class="box">' + cfg.precos.map(function (p) {
        return '<div class="pr"><span>' + p.t + (p.obs ? "<small>" + p.obs + "</small>" : "") + "</span><b>" + p.v + "</b></div>";
      }).join("") + "</div>";
    }
    h += "<p><b>" + cfg.fecho + "</b></p>"
      + '<a class="b wa" target="_blank" rel="noopener" href="' + waIna("Oi, Ina! Vi a proposta do app " + nome + " e quero fechar o meu 😊") + '">💬 Quero o meu app</a>'
      + '<a class="b" style="background:#fff;color:#1f9d55;border-color:#1f9d55" target="_blank" rel="noopener" href="' + waIna("Oi, Ina! Vi a proposta do app " + nome + " e tenho uma dúvida:") + '">Tenho uma dúvida</a>'
      + '<button class="n" data-p="fechar">Voltar para o app</button>'
      + '<p class="assin">' + ASSIN + "</p>";
    abrir(h);
  }

  window.inatProposta = telaProposta;

  function iniciar() {
    if (forcar) { telaPergunta(); return; }
    if (!fim) return;                       // não é demonstração
    if (hoje() < fim) return;               // ainda não é o último dia
    if (lsGet(chaveVisto) === hoje()) return; // já perguntou hoje
    setTimeout(telaPergunta, 1500);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
