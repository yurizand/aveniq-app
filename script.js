
const tools = document.querySelectorAll(".tool-card");

// Criar janela das ferramentas
const modal = document.createElement("div");
modal.id = "aveniq-modal";

modal.innerHTML = `
  <div class="modal-content">
    <button id="close-modal" aria-label="Fechar">✕</button>
    <div id="modal-body"></div>
  </div>
`;

document.body.appendChild(modal);

// Estilo da janela
const modalStyle = document.createElement("style");
modalStyle.textContent = `
  #aveniq-modal {
    display: none;
    position: fixed;
    inset: 0;
    z-index: 9999;
    background: rgba(0,0,0,.8);
    backdrop-filter: blur(8px);
    justify-content: center;
    align-items: center;
    padding: 18px;
  }

  .modal-content {
    background: #111625;
    border: 1px solid #7546ad;
    border-radius: 20px;
    padding: 25px;
    width: 100%;
    max-width: 430px;
    max-height: 85vh;
    overflow-y: auto;
    position: relative;
  }

  #close-modal {
    float: right;
    background: #252b3d;
    border: none;
    color: white;
    padding: 9px 13px;
    border-radius: 8px;
    font-size: 18px;
  }

  #modal-body h2 {
    margin: 10px 0 20px;
    color: #c69aff;
  }

  #modal-body input,
  #modal-body textarea,
  #modal-body select {
    display: block;
    width: 100%;
    padding: 13px;
    margin: 12px 0;
    border: 1px solid #393e55;
    border-radius: 10px;
    background: #090b14;
    color: white;
    font: inherit;
  }

  #modal-body textarea {
    min-height: 150px;
    resize: vertical;
  }

  #modal-body button {
    padding: 12px 18px;
    margin: 5px 4px 5px 0;
    border: none;
    border-radius: 9px;
    background: linear-gradient(110deg,#a855f7,#38bdf8);
    color: white;
    font-weight: bold;
    font-size: 15px;
  }

  #modal-body p {
    color: #b5b8ca;
    margin: 12px 0;
  }

  #modal-body .result {
    color: #c69aff;
    font-size: 22px;
    font-weight: bold;
  }
`;
document.head.appendChild(modalStyle);

const body = document.getElementById("modal-body");

function openTool(content) {
  body.innerHTML = content;
  modal.style.display = "flex";
}

function closeTool() {
  modal.style.display = "none";
}

document.getElementById("close-modal")
  .addEventListener("click", closeTool);

modal.addEventListener("click", event => {
  if (event.target === modal) closeTool();
});

// 1. CALCULADORA
function calculator() {
  openTool(`
    <h2>🧮 Calculadora</h2>
    <input id="num1" type="number" placeholder="Primeiro número">
    <select id="operation">
      <option value="+">Adição (+)</option>
      <option value="-">Subtração (-)</option>
      <option value="*">Multiplicação (×)</option>
      <option value="/">Divisão (÷)</option>
    </select>
    <input id="num2" type="number" placeholder="Segundo número">
    <button id="calculate">Calcular</button>
    <p class="result" id="calc-result">Resultado: —</p>
  `);

  document.getElementById("calculate").onclick = () => {
    const a = Number(document.getElementById("num1").value);
    const b = Number(document.getElementById("num2").value);
    const op = document.getElementById("operation").value;

    if (
      document.getElementById("num1").value === "" ||
      document.getElementById("num2").value === ""
    ) {
      document.getElementById("calc-result").textContent =
        "Preencha os dois números.";
      return;
    }

    let result;

    if (op === "+") result = a + b;
    if (op === "-") result = a - b;
    if (op === "*") result = a * b;
    if (op === "/") {
      if (b === 0) {
        document.getElementById("calc-result").textContent =
          "Não é possível dividir por zero.";
        return;
      }
      result = a / b;
    }

    document.getElementById("calc-result").textContent =
      "Resultado: " + result;
  };
}

// 2. CONVERSOR
function converter() {
  openTool(`
    <h2>📏 Conversor de medidas</h2>
    <input id="convert-value" type="number" placeholder="Digite um valor">

    <select id="convert-type">
      <option value="km">Quilômetros para metros</option>
      <option value="m">Metros para quilômetros</option>
      <option value="cm">Centímetros para metros</option>
      <option value="kg">Quilogramas para gramas</option>
      <option value="g">Gramas para quilogramas</option>
      <option value="l">Litros para mililitros</option>
      <option value="ml">Mililitros para litros</option>
    </select>

    <button id="convert-button">Converter</button>
    <p class="result" id="convert-result">Resultado: —</p>
  `);

  document.getElementById("convert-button").onclick = () => {
    const value = Number(
      document.getElementById("convert-value").value
    );
    const type = document.getElementById("convert-type").value;

    if (document.getElementById("convert-value").value === "") {
      document.getElementById("convert-result").textContent =
        "Digite um valor.";
      return;
    }

    const conversions = {
      km: [value * 1000, "metros"],
      m: [value / 1000, "quilômetros"],
      cm: [value / 100, "metros"],
      kg: [value * 1000, "gramas"],
      g: [value / 1000, "quilogramas"],
      l: [value * 1000, "mililitros"],
      ml: [value / 1000, "litros"]
    };

    const [result, unit] = conversions[type];

    document.getElementById("convert-result").textContent =
      `${result} ${unit}`;
  };
}

// 3. BLOCO DE NOTAS
function notes() {
  openTool(`
    <h2>📝 Bloco de notas</h2>
    <p>Suas anotações ficam salvas neste dispositivo.</p>
    <textarea id="notes-text" placeholder="Escreva suas ideias aqui..."></textarea>
    <p id="notes-status">Suas notas serão salvas automaticamente.</p>
    <button id="clear-notes">Limpar notas</button>
  `);

  const area = document.getElementById("notes-text");
  const status = document.getElementById("notes-status");

  area.value = localStorage.getItem("aveniq-notes") || "";

  area.addEventListener("input", () => {
    try {
      localStorage.setItem("aveniq-notes", area.value);
      status.textContent = "✓ Anotação salva!";
    } catch (error) {
      status.textContent = "Não foi possível salvar neste dispositivo.";
    }
  });

  document.getElementById("clear-notes").onclick = () => {
    if (confirm("Deseja apagar todas as suas anotações?")) {
      area.value = "";
      localStorage.removeItem("aveniq-notes");
      status.textContent = "Anotações apagadas.";
    }
  };
}

// 4. CRONÔMETRO
function stopwatch() {
  let elapsed = 0;
  let interval = null;

  openTool(`
    <h2>⏱️ Cronômetro</h2>
    <p class="result" id="timer-display">00:00:00</p>
    <button id="start-timer">Iniciar</button>
    <button id="stop-timer">Pausar</button>
    <button id="reset-timer">Zerar</button>
  `);

  const display = document.getElementById("timer-display");

  function updateDisplay() {
    const hours = Math.floor(elapsed / 3600);
    const minutes = Math.floor((elapsed % 3600) / 60);
    const seconds = elapsed % 60;

    display.textContent = [hours, minutes, seconds]
      .map(number => String(number).padStart(2, "0"))
      .join(":");
  }

  document.getElementById("start-timer").onclick = () => {
    if (interval !== null) return;

    interval = setInterval(() => {
      elapsed++;
      updateDisplay();
    }, 1000);
  };

  document.getElementById("stop-timer").onclick = () => {
    clearInterval(interval);
    interval = null;
  };

  document.getElementById("reset-timer").onclick = () => {
    clearInterval(interval);
    interval = null;
    elapsed = 0;
    updateDisplay();
  };
}

// Abrir ferramenta ao tocar nos cartões
tools.forEach((tool, index) => {
  tool.style.cursor = "pointer";

  tool.addEventListener("click", () => {
    if (index === 0) calculator();
    if (index === 1) converter();
    if (index === 2) notes();
    if (index === 3) stopwatch();
  });
});

console.log("AVENIQ iniciado com sucesso!");

/* ===== MENU LATERAL AVENIQ ===== */

const menuButton = document.querySelector(".menu-button");
const menuClose = document.querySelector(".menu-close");
const menuOverlay = document.querySelector(".menu-overlay");
const menuLinks = document.querySelectorAll(".side-menu nav a");

function openMenu() {
  document.body.classList.add("menu-open");
  menuButton.setAttribute("aria-expanded", "true");
}

function closeMenu() {
  document.body.classList.remove("menu-open");
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", openMenu);
menuClose.addEventListener("click", closeMenu);
menuOverlay.addEventListener("click", closeMenu);

menuLinks.forEach(link => {
  link.addEventListener("click", closeMenu);
});
