const url = "http://localhost:3000/quartos";

const quartos = [];

let quartoAtual = null;

carregarQuartos();

async function carregarQuartos() {
  const response = await fetch(url + "/listar");

  const data = await response.json();

  quartos.length = 0;
  quartos.push(...data);

  renderizarQuartos();
}

function renderizarQuartos() {
  const tbody = document.getElementById("lista-quartos");

  tbody.innerHTML = "";

  quartos.forEach((quarto) => {
    tbody.innerHTML += `
        <tr>

            <td>${quarto.numero}</td>

            <td>${quarto.tipo}</td>

            <td>

                <button
                class="ver"
                onclick="verReservas(${quarto.id})">
                Ver Reservas
                </button>

                <button
                onclick="abrirEditar(
                ${quarto.id},
                '${quarto.numero}',
                '${quarto.tipo}'
                )">
                Editar
                </button>

                <button
                class="excluir"
                onclick="deletarQuarto(${quarto.id})">
                Excluir
                </button>

            </td>

        </tr>
        `;
  });
}

function abrirModal() {
  document.getElementById("modal").style.display = "flex";
}

function fecharModal() {
  document.getElementById("modal").style.display = "none";

  document.getElementById("numero").value = "";
  document.getElementById("tipo").value = "";

  quartoAtual = null;
}

function abrirEditar(id, numero, tipo) {
  quartoAtual = id;

  document.getElementById("numero").value = numero;
  document.getElementById("tipo").value = tipo;

  abrirModal();
}

async function salvarQuarto() {
  const novoQuarto = {
    numero: document.getElementById("numero").value,

    tipo: document.getElementById("tipo").value,
  };

  let response;

  if (quartoAtual) {
    response = await fetch(url + "/atualizar/" + quartoAtual, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(novoQuarto),
    });
  } else {
    response = await fetch(url + "/cadastrar", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(novoQuarto),
    });
  }

  fecharModal();
  carregarQuartos();
}

async function deletarQuarto(id) {
  const confirmar = confirm("Deseja excluir o quarto?");

  if (!confirmar) return;

  await fetch(url + "/excluir/" + id, {
    method: "DELETE",
  });

  carregarQuartos();
}

function verReservas(id) {
  localStorage.setItem("quarto_id", id);

  window.location.href = "reservas.html";
}
