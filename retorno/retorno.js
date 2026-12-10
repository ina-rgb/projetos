/* Robô Retorno dos Clientes — I.N.A.T
   Uma vez por mês (a partir do dia 5) pergunta à cliente como o app está ajudando.
   Como usar em qualquer app (uma linha antes de </body>):
   <script charset="utf-8" src="https://ina-rgb.github.io/projetos/retorno/retorno.js" data-app-id="capilar" data-app-nome="Agenda Capilar"></script>
   Opcional: data-cliente="Nome" (para apps sem o link especial com nome).
   Só aparece para clientes com licença (link especial) ou com data-cliente; nunca na demonstração. */
(function () {
  var URL_ROBO = "COLE_AQUI_O_LINK_DO_ROBO"; // link do app da web do Apps Script
  var DIA_INICIO = 5;

  var tag = document.currentScript;
  if (!tag || URL_ROBO.indexOf("https://") !== 0) return;
  var appId = tag.getAttribute("data-app-id") || "";
  var appNome = tag.getAttribute("data-app-nome") || appId || document.title;
  var qs = new URLSearchParams(location.search);
  if (qs.get("demo")) return;

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var lic = {};
  try { lic = JSON.parse(lsGet("inat-lic-" + appId)) || {}; } catch (e) { lic = {}; }
  var cliente = tag.getAttribute("data-cliente") || lic.nome || lic.id || "";
  if (!cliente) return; // demonstração ou visitante: não pergunta

  var hoje = new Date();
  var mes = hoje.getFullYear() + "-" + String(hoje.getMonth() + 1).padStart(2, "0");
  var chave = "inat-retorno-" + appId + "-" + mes;
  var dataHoje = mes + "-" + String(hoje.getDate()).padStart(2, "0");
  if (hoje.getDate() < DIA_INICIO || lsGet(chave) === "ok" || lsGet(chave) === dataHoje) return;

  var css = ""
    + ".inr-bg{position:fixed;inset:0;background:rgba(20,20,20,.45);display:flex;align-items:flex-end;justify-content:center;z-index:99999;font:16px/1.45 system-ui,-apple-system,Segoe UI,sans-serif}"
    + ".inr{background:#fff;color:#1d1d1d;width:100%;max-width:480px;border-radius:22px 22px 0 0;padding:22px 18px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -6px 30px rgba(0,0,0,.2);max-height:92vh;overflow:auto}"
    + "@media(min-width:560px){.inr-bg{align-items:center}.inr{border-radius:22px}}"
    + ".inr h2{font-size:21px;margin:0 0 4px}.inr p{margin:0 0 14px;color:#555}"
    + ".inr-g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px}"
    + ".inr-n{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-bottom:14px}"
    + ".inr button{font:inherit;border:2px solid #ddd;background:#fafafa;color:#1d1d1d;border-radius:14px;min-height:48px;cursor:pointer}"
    + ".inr-g button{padding:10px 4px;font-weight:600;font-size:15px}.inr-g button span{display:block;font-size:28px}"
    + ".inr button.on{border-color:#1b7f4b;background:#dff7e8}"
    + ".inr label.t{display:block;font-weight:600;margin:0 0 6px}"
    + ".inr textarea,.inr input[type=text]{width:100%;box-sizing:border-box;font:inherit;font-size:16px;border:2px solid #ddd;border-radius:14px;padding:10px;margin-bottom:12px}"
    + ".inr .ck{display:flex;gap:10px;align-items:flex-start;margin-bottom:16px;font-size:15px}.inr .ck input{width:24px;height:24px;flex:none}"
    + ".inr .env{width:100%;background:#1b7f4b;color:#fff;border-color:#1b7f4b;font-weight:700;font-size:17px}"
    + ".inr .dep{width:100%;margin-top:8px;background:transparent;border-color:transparent;color:#666}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var primeiroNome = String(cliente).split(" ")[0];

  var bg = document.createElement("div");
  bg.className = "inr-bg";
  bg.innerHTML = '<div class="inr" role="dialog" aria-modal="true" aria-label="Como está o seu app">'
    + "<h2>Oi, " + esc(primeiroNome) + "! 💛</h2>"
    + "<p>Estou cuidando do seu app. Como ele está te ajudando este mês?</p>"
    + '<div class="inr-g">'
    + '<button data-h="otimo"><span>😍</span>Ótimo</button>'
    + '<button data-h="bom"><span>🙂</span>Bom</button>'
    + '<button data-h="problema"><span>😟</span>Tive um problema</button></div>'
    + '<label class="t">De 0 a 10, quanto o app te ajuda?</label><div class="inr-n"></div>'
    + '<label class="t" for="inr-txt">Quer contar mais? (opcional)</label>'
    + '<textarea id="inr-txt" rows="3" placeholder="Escreva aqui…"></textarea>'
    + '<label class="ck"><input type="checkbox" id="inr-ok"> Autorizo usar meu comentário nas redes da I.N.A.T</label>'
    + '<button class="env">Enviar</button><button class="dep">Agora não</button></div>';

  var notas = bg.querySelector(".inr-n");
  for (var i = 0; i <= 10; i++) notas.insertAdjacentHTML("beforeend", '<button data-n="' + i + '">' + i + "</button>");

  var humor = "", nota = "";
  bg.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.h) { humor = b.dataset.h; marcar(".inr-g button", b); }
    if (b.dataset.n) { nota = b.dataset.n; marcar(".inr-n button", b); }
    if (b.classList.contains("dep")) { lsSet(chave, dataHoje); bg.remove(); }
    if (b.classList.contains("env")) enviar(b);
  });
  function marcar(sel, b) { bg.querySelectorAll(sel).forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); }

  function enviar(b) {
    if (!humor) { bg.querySelector("p").textContent = "Toque numa das carinhas para eu saber como está 🙂"; return; }
    b.disabled = true; b.textContent = "Enviando…";
    var dados = {
      app: appNome, appId: appId, cliente: cliente, humor: humor, nota: nota,
      texto: bg.querySelector("#inr-txt").value.slice(0, 1000),
      autoriza: bg.querySelector("#inr-ok").checked
    };
    fetch(URL_ROBO, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(dados) })
      .then(function () {
        lsSet(chave, "ok");
        bg.querySelector(".inr").innerHTML = "<h2>Obrigada, " + esc(primeiroNome) + "! 💛</h2><p>"
          + (humor === "problema" ? "A Ina já recebeu seu aviso e vai te chamar no WhatsApp." : "Seu retorno me ajuda a deixar o app cada vez melhor.")
          + '</p><button class="env">Fechar</button>';
        bg.querySelector(".env").onclick = function () { bg.remove(); };
      })
      .catch(function () { b.disabled = false; b.textContent = "Tentar de novo"; });
  }

  setTimeout(function () { document.body.appendChild(bg); }, 2500);
})();
