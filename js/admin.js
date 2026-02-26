const senhaCorreta = "1234";

const loginBox = document.getElementById("loginBox");
const painel = document.getElementById("painel");
const lista = document.getElementById("listaAdmin");

let dados = [];

function login() {
  if (senha.value === senhaCorreta) {
    loginBox.style.display = "none";
    painel.style.display = "block";
    carregar();
  } else {
    alert("Senha incorreta");
  }
}

function carregar() {

  dados = JSON.parse(localStorage.getItem("agenda")) || [];

  lista.innerHTML = "";

  dados
  .sort((a,b)=>(a.data+a.hora).localeCompare(b.data+b.hora))
  .forEach(a => {

    const cabelo = a.servicos.find(s =>
      s === "Degradê" || s === "Social"
    );

    const barba = a.servicos.includes("Barba");
    const sobrancelha = a.servicos.includes("Sobrancelha");

    const li = document.createElement("li");

    li.innerHTML = `
      <strong>📅 ${a.data} ⏰ ${a.hora}</strong>
      👤 ${a.nome}
      📞 ${a.telefone}
      ✂️ Cabelo: ${cabelo || "Não"}
      🧔 Barba: ${barba ? "Sim" : "Não"}
      ✨ Sobrancelha: ${sobrancelha ? "Sim" : "Não"}
      💰 Total: R$${a.total}
      <a href="https://wa.me/55${a.telefone}" target="_blank">📲 WhatsApp</a>
    `;

    lista.appendChild(li);
  });
}

function gerarTexto() {

  let texto = "💈 BARBEARIA REIS - RELATÓRIO DE AGENDAMENTOS 💈\n\n";

  dados
  .sort((a,b)=>(a.data+a.hora).localeCompare(b.data+b.hora))
  .forEach(a => {

    const cabelo = a.servicos.find(s =>
      s === "Degradê" || s === "Social"
    );

    const barba = a.servicos.includes("Barba") ? "Sim" : "Não";
    const sobrancelha = a.servicos.includes("Sobrancelha") ? "Sim" : "Não";

    texto +=
`📅 Data: ${a.data}
⏰ Hora: ${a.hora}
👤 Cliente: ${a.nome}
📞 Telefone: ${a.telefone}
✂️ Cabelo: ${cabelo || "Não"}
🧔 Barba: ${barba}
✨ Sobrancelha: ${sobrancelha}
💰 Total: R$${a.total}
────────────────────────────

`;
  });

  return texto;
}

/* ===== COPIAR ===== */
function copiar() {
  navigator.clipboard.writeText(gerarTexto());
  alert("Copiado!");
}

/* ===== BAIXAR TXT ===== */
function baixar() {

  const blob = new Blob([gerarTexto()], { type: "text/plain" });

  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);
  link.download = "relatorio-barbearia.txt";

  link.click();
}

/* ===== LIMPAR ===== */
function limpar() {
  if (confirm("Apagar todos os agendamentos?")) {
    localStorage.removeItem("agenda");
    carregar();
  }
}