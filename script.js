
/* =====================================
   AVENIQ — SISTEMA PRINCIPAL
===================================== */

const tools = document.querySelectorAll(".tool-card");

/* =====================================
   MENU LATERAL
===================================== */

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

/* =====================================
   JANELA DAS FERRAMENTAS
===================================== */

const modal = document.createElement("div");
modal.id = "aveniq-modal";

modal.innerHTML = `
  <div class="modal-content">
    <button id="close-modal" aria-label="Fechar">✕</button>
    <div id="modal-body"></div>
  </div>
`;

document.body.appendChild(modal);

const modalStyle = document.createElement("style");

modalStyle.textContent = `
  #aveniq-modal {
    display: none;
    position: fixed;
    inset: 0;
    z-index: 9999;
    background: rgba(0,0,0,.82);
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
    color: white;
  }

  #close-modal {
    float: right;
    background: #252b3d;
    border: none;
    color: white;
    padding: 9px 13px;
    border-radius: 8px;
    font-size: 18px;
    cursor: pointer;
  }

  #modal-body h2 {
    margin: 10px 0 20px;
    color: #c69aff;
  }

  #modal-body input,
  #modal-body textarea,
  #modal-body select {
    display: block;
    box-sizing: border-box;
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
    cursor: pointer;
  }

  #modal-body p {
    color: #b5b8ca;
    margin: 12px 0;
  }

  #modal-body .result {
    color: #c69aff;
    font-size: 22px;
    font-weight: bold;
    overflow-wrap: anywhere;
  }

  #modal-body .calc-display {
    font-size: 30px;
    text-align: right;
    min-height: 45px;
    background: #090b14;
    border: 1px solid #393e55;
    border-radius: 12px;
    padding: 12px;
    overflow-wrap: anywhere;
  }

  #modal-body .calc-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    margin-top: 15px;
  }

  #modal-body .calc-grid button {
    margin: 0;
    min-height: 52px;
    padding: 8px;
  }

  #modal-body .calc-grid .operator {
    background: #7546ad;
  }

  #modal-body .calc-grid .equal {
    background: linear-gradient(110deg,#a855f7,#38bdf8);
  }

  #modal-body .tool-description {
    line-height: 1.5;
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

/* =====================================
   1. CALCULADORA AVANÇADA
===================================== */

function calculator() {
  openTool(`
    <h2>🧮 Calculadora avançada</h2>

    <div class="calc-display" id="calc-display">0</div>

    <div class="calc-grid">
      <button data-calc="clear">AC</button>
      <button data-calc="back">⌫</button>
      <button data-calc="%">%</button>
      <button class="operator" data-calc="/">÷</button>

      <button data-calc="7">7</button>
      <button data-calc="8">8</button>
      <button data-calc="9">9</button>
      <button class="operator" data-calc="*">×</button>

      <button data-calc="4">4</button>
      <button data-calc="5">5</button>
      <button data-calc="6">6</button>
      <button class="operator" data-calc="-">−</button>

      <button data-calc="1">1</button>
      <button data-calc="2">2</button>
      <button data-calc="3">3</button>
      <button class="operator" data-calc="+">+</button>

      <button data-calc="sqrt">√</button>
      <button data-calc="0">0</button>
      <button data-calc=".">.</button>
      <button class="equal" data-calc="=">=</button>

      <button data-calc="square">x²</button>
      <button data-calc="sign">±</button>
    </div>

    <p id="calc-status">Calculadora AVENIQ</p>
  `);

  let expression = "";
  let finished = false;

  const display = document.getElementById("calc-display");
  const status = document.getElementById("calc-status");

  function update() {
    display.textContent = expression || "0";
  }

  function calculate() {
    if (!expression) return;

    try {
      if (!/^[0-9+\-*/().% ]+$/.test(expression)) {
        throw new Error();
      }

      const result = Function(
        '"use strict"; return (' + expression + ')'
      )();

      if (!Number.isFinite(result)) {
        throw new Error();
      }

      expression = String(Number(result.toPrecision(12)));
      finished = true;
      status.textContent = "Resultado calculado.";
      update();

    } catch {
      status.textContent = "Expressão inválida.";
    }
  }

  body.querySelectorAll("[data-calc]").forEach(button => {
    button.addEventListener("click", () => {
      const value = button.dataset.calc;

      if (value === "clear") {
        expression = "";
        finished = false;
        status.textContent = "Calculadora AVENIQ";
      }

      else if (value === "back") {
        expression = expression.slice(0, -1);
        finished = false;
      }

      else if (value === "=") {
        calculate();
        return;
      }

      else if (value === "sqrt") {
        const number = Number(expression);

        if (!expression || number < 0) {
          status.textContent = "Não é possível calcular essa raiz.";
          return;
        }

        expression = String(Math.sqrt(number));
        finished = true;
      }

      else if (value === "square") {
        const number = Number(expression);

        if (!expression) return;

        expression = String(number * number);
        finished = true;
      }

      else if (value === "sign") {
        const number = Number(expression);

        if (!expression) return;

        expression = String(-number);
        finished = false;
      }

      else if (value === "%") {
        if (!expression) return;

        expression = String(Number(expression) / 100);
        finished = true;
      }

      else {
        if (finished && /[0-9.]/.test(value)) {
          expression = "";
        }

        finished = false;
        expression += value;
      }

      update();
    });
  });
}

/* =====================================
   2. CONVERSOR INTELIGENTE
===================================== */

function converter() {
  openTool(`
    <h2>💱 Conversor inteligente</h2>

    <input id="convert-value" type="number" placeholder="Digite um valor">

    <select id="convert-type">
      <option value="km">Quilômetros → Metros</option>
      <option value="m">Metros → Quilômetros</option>
      <option value="cm">Centímetros → Metros</option>
      <option value="kg">Quilogramas → Gramas</option>
      <option value="g">Gramas → Quilogramas</option>
      <option value="l">Litros → Mililitros</option>
      <option value="ml">Mililitros → Litros</option>
      <option value="c">Celsius → Fahrenheit</option>
      <option value="f">Fahrenheit → Celsius</option>
    </select>

    <button id="convert-button">Converter</button>
    <p class="result" id="convert-result">Resultado: —</p>
    <p>Conversões de moedas serão adicionadas em uma atualização futura.</p>
  `);

  document.getElementById("convert-button").onclick = () => {
    const input = document.getElementById("convert-value");
    const value = Number(input.value);
    const type = document.getElementById("convert-type").value;

    if (input.value === "" || !Number.isFinite(value)) {
      document.getElementById("convert-result").textContent =
        "Digite um valor válido.";
      return;
    }

    const conversions = {
      km: [value * 1000, "metros"],
      m: [value / 1000, "quilômetros"],
      cm: [value / 100, "metros"],
      kg: [value * 1000, "gramas"],
      g: [value / 1000, "quilogramas"],
      l: [value * 1000, "mililitros"],
      ml: [value / 1000, "litros"],
      c: [(value * 9 / 5) + 32, "°F"],
      f: [(value - 32) * 5 / 9, "°C"]
    };

    const [result, unit] = conversions[type];

    document.getElementById("convert-result").textContent =
      `${Number(result.toFixed(4))} ${unit}`;
  };
}

/* =====================================
   3. ORGANIZADOR DE TAREFAS
===================================== */

function tasks() {
  openTool(`
    <h2>📋 Organizador de tarefas</h2>

    <input id="task-input" placeholder="Digite uma tarefa">

    <select id="task-priority">
      <option value="Normal">Prioridade normal</option>
      <option value="Alta">Prioridade alta</option>
      <option value="Baixa">Prioridade baixa</option>
    </select>

    <button id="add-task">Adicionar tarefa</button>

    <div id="task-list"></div>
  `);

  const input = document.getElementById("task-input");
  const list = document.getElementById("task-list");

  let savedTasks = [];

  try {
    savedTasks = JSON.parse(
      localStorage.getItem("aveniq-tasks") || "[]"
    );

    if (!Array.isArray(savedTasks)) savedTasks = [];
  } catch {
    savedTasks = [];
  }

  function saveTasks() {
    localStorage.setItem("aveniq-tasks", JSON.stringify(savedTasks));
  }

  function render() {
    list.innerHTML = "";

    if (!savedTasks.length) {
      list.innerHTML = "<p>Nenhuma tarefa adicionada.</p>";
      return;
    }

    savedTasks.forEach((task, index) => {
      const item = document.createElement("div");
      item.style.padding = "12px";
      item.style.margin = "10px 0";
      item.style.background = "#20283a";
      item.style.borderRadius = "10px";

      const title = document.createElement("strong");
      title.textContent = task.text;
      title.style.display = "block";

      const priority = document.createElement("small");
      priority.textContent = "Prioridade: " + task.priority;

      const remove = document.createElement("button");
      remove.textContent = task.done ? "Concluída ✓" : "Concluir";
      remove.style.display = "block";

      remove.onclick = () => {
        task.done = !task.done;
        saveTasks();
        render();
      };

      const del = document.createElement("button");
      del.textContent = "Excluir";

      del.onclick = () => {
        savedTasks.splice(index, 1);
        saveTasks();
        render();
      };

      if (task.done) {
        title.style.textDecoration = "line-through";
        title.style.opacity = "0.6";
      }

      item.append(title, priority, remove, del);
      list.appendChild(item);
    });
  }

  document.getElementById("add-task").onclick = () => {
    const text = input.value.trim();

    if (!text) return;

    savedTasks.push({
      text,
      priority: document.getElementById("task-priority").value,
      done: false
    });

    input.value = "";
    saveTasks();
    render();
  };

  render();
}

/* =====================================
   4. POMODORO
===================================== */

function pomodoro() {
  openTool(`
    <h2>⏳ Foco e produtividade</h2>

    <p>Tempo de foco</p>
    <div class="result" id="pomo-display">25:00</div>

    <button id="pomo-start">Iniciar</button>
    <button id="pomo-pause">Pausar</button>
    <button id="pomo-reset">Reiniciar</button>

    <p id="pomo-status">Pronto para começar?</p>
  `);

  let remaining = 25 * 60;
  let interval = null;

  const display = document.getElementById("pomo-display");
  const status = document.getElementById("pomo-status");

  function update() {
    const minutes = Math.floor(remaining / 60);
    const seconds = remaining % 60;

    display.textContent =
      `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  document.getElementById("pomo-start").onclick = () => {
    if (interval !== null) return;

    status.textContent = "Hora de focar!";

    interval = setInterval(() => {
      remaining--;
      update();

      if (remaining <= 0) {
        clearInterval(interval);
        interval = null;
        status.textContent = "Sessão concluída! Faça uma pausa.";
      }
    }, 1000);
  };

  document.getElementById("pomo-pause").onclick = () => {
    clearInterval(interval);
    interval = null;
    status.textContent = "Temporizador pausado.";
  };

  document.getElementById("pomo-reset").onclick = () => {
    clearInterval(interval);
    interval = null;
    remaining = 25 * 60;
    status.textContent = "Pronto para começar?";
    update();
  };
}

/* =====================================
   5. CALENDÁRIO
===================================== */

function calendar() {
  openTool(`
    <h2>📅 Calendário</h2>

    <input type="date" id="event-date">
    <input type="text" id="event-name" placeholder="Nome do compromisso">

    <button id="save-event">Salvar compromisso</button>

    <div id="event-list"></div>
  `);

  const dateInput = document.getElementById("event-date");
  const nameInput = document.getElementById("event-name");
  const list = document.getElementById("event-list");

  let events = [];

  try {
    events = JSON.parse(
      localStorage.getItem("aveniq-events") || "[]"
    );

    if (!Array.isArray(events)) events = [];
  } catch {
    events = [];
  }

  function render() {
    list.innerHTML = "";

    events.sort((a, b) => a.date.localeCompare(b.date));

    events.forEach((event, index) => {
      const item = document.createElement("div");
      item.style.padding = "12px";
      item.style.margin = "10px 0";
      item.style.background = "#20283a";
      item.style.borderRadius = "10px";

      const info = document.createElement("p");
      info.textContent = `${event.date} — ${event.name}`;

      const remove = document.createElement("button");
      remove.textContent = "Excluir";

      remove.onclick = () => {
        events.splice(index, 1);
        localStorage.setItem("aveniq-events", JSON.stringify(events));
        render();
      };

      item.append(info, remove);
      list.appendChild(item);
    });
  }

  document.getElementById("save-event").onclick = () => {
    if (!dateInput.value || !nameInput.value.trim()) return;

    events.push({
      date: dateInput.value,
      name: nameInput.value.trim()
    });

    localStorage.setItem("aveniq-events", JSON.stringify(events));

    dateInput.value = "";
    nameInput.value = "";

    render();
  };

  render();
}

/* =====================================
   6. GERADOR DE SENHAS
===================================== */

function password() {
  openTool(`
    <h2>🔐 Gerador de senhas</h2>

    <label for="password-length">Tamanho da senha</label>

    <input
      type="number"
      id="password-length"
      min="12"
      max="64"
      value="16"
    >

    <button id="generate-password">Gerar senha</button>

    <input id="password-result" readonly placeholder="Sua senha aparecerá aqui">

    <button id="copy-password">Copiar senha</button>

    <p id="password-status">Use uma senha diferente para cada conta.</p>
  `);

  const result = document.getElementById("password-result");

  document.getElementById("generate-password").onclick = () => {
    const length = Number(
      document.getElementById("password-length").value
    );

    if (!Number.isInteger(length) || length < 12 || length > 64) {
      document.getElementById("password-status").textContent =
        "Escolha um tamanho entre 12 e 64.";
      return;
    }

    const chars =
      "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*";

    const random = new Uint32Array(length);
    crypto.getRandomValues(random);

    result.value = Array.from(random)
      .map(number => chars[number % chars.length])
      .join("");

    document.getElementById("password-status").textContent =
      "Senha gerada neste dispositivo.";
  };

  document.getElementById("copy-password").onclick = async () => {
    if (!result.value) return;

    try {
      await navigator.clipboard.writeText(result.value);
      document.getElementById("password-status").textContent =
        "Senha copiada!";
    } catch {
      document.getElementById("password-status").textContent =
        "Não foi possível copiar automaticamente.";
    }
  };
}

/* =====================================
   7. CONTROLE FINANCEIRO
===================================== */

function finance() {
  openTool(`
    <h2>📊 Controle financeiro</h2>

    <input type="text" id="finance-name" placeholder="Descrição do gasto">
    <input type="number" id="finance-value" min="0" step="0.01" placeholder="Valor em R$">

    <button id="add-expense">Adicionar gasto</button>

    <p class="result" id="finance-total">Total: R$ 0,00</p>

    <div id="finance-list"></div>
  `);

  const name = document.getElementById("finance-name");
  const value = document.getElementById("finance-value");
  const list = document.getElementById("finance-list");
  const total = document.getElementById("finance-total");

  let expenses = [];

  try {
    expenses = JSON.parse(
      localStorage.getItem("aveniq-expenses") || "[]"
    );

    if (!Array.isArray(expenses)) expenses = [];
  } catch {
    expenses = [];
  }

  function render() {
    list.innerHTML = "";

    const sum = expenses.reduce((acc, item) => acc + item.value, 0);

    total.textContent = "Total: " + sum.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });

    expenses.forEach((expense, index) => {
      const item = document.createElement("div");
      item.style.padding = "12px";
      item.style.margin = "10px 0";
      item.style.background = "#20283a";
      item.style.borderRadius = "10px";

      const info = document.createElement("p");
      info.textContent = expense.name + " — " +
        expense.value.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL"
        });

      const remove = document.createElement("button");
      remove.textContent = "Excluir";

      remove.onclick = () => {
        expenses.splice(index, 1);
        localStorage.setItem("aveniq-expenses", JSON.stringify(expenses));
        render();
      };

      item.append(info, remove);
      list.appendChild(item);
    });
  }

  document.getElementById("add-expense").onclick = () => {
    const amount = Number(value.value);
    const description = name.value.trim();

    if (!description || value.value === "" ||
        !Number.isFinite(amount) || amount <= 0) return;

    expenses.push({
      name: description,
      value: amount
    });

    localStorage.setItem("aveniq-expenses", JSON.stringify(expenses));

    name.value = "";
    value.value = "";

    render();
  };

  render();
}

/* =====================================
   8. EDITOR DE TEXTOS
===================================== */

function editor() {
  openTool(`
    <h2>📝 Editor de textos</h2>

    <input id="editor-title" placeholder="Título do texto">

    <textarea id="editor-text" placeholder="Comece a escrever..."></textarea>

    <button id="save-text">Salvar texto</button>
    <button id="download-text">Baixar .txt</button>

    <p id="editor-status">Seus textos ficam neste dispositivo.</p>
  `);

  const title = document.getElementById("editor-title");
  const text = document.getElementById("editor-text");
  const status = document.getElementById("editor-status");

  document.getElementById("save-text").onclick = () => {
    try {
      localStorage.setItem("aveniq-editor-title", title.value);
      localStorage.setItem("aveniq-editor-text", text.value);

      status.textContent = "✓ Texto salvo!";
    } catch {
      status.textContent = "Não foi possível salvar.";
    }
  };

  title.value = localStorage.getItem("aveniq-editor-title") || "";
  text.value = localStorage.getItem("aveniq-editor-text") || "";

  document.getElementById("download-text").onclick = () => {
    const content = title.value + "\n\n" + text.value;

    const file = new Blob([content], {
      type: "text/plain;charset=utf-8"
    });

    const url = URL.createObjectURL(file);
    const link = document.createElement("a");

    link.href = url;
    link.download = "texto-aveniq.txt";
    link.click();

    URL.revokeObjectURL(url);
  };
}

/* =====================================
   ABERTURA DAS FERRAMENTAS
===================================== */

const toolActions = {
  calculator,
  converter,
  tasks,
  pomodoro,
  calendar,
  password,
  finance,
  editor
};

tools.forEach(tool => {
  tool.style.cursor = "pointer";

  tool.addEventListener("click", () => {
    const action = toolActions[tool.dataset.tool];

    if (action) action();
  });
});

console.log("AVENIQ iniciado com sucesso!");
});
