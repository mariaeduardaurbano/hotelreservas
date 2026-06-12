const url = "http://localhost:3000/reservas";

const reservas = [];

const quarto_id = localStorage.getItem("quarto_id");

carregarReservas();

async function carregarReservas() {
  const response = await fetch(url + "/quarto/" + quarto_id);

  const data = await response.json();

  reservas.length = 0;

  reservas.push(...data);

  renderizarReservas();
}

function renderizarReservas() {
  const tbody = document.getElementById("lista-reservas");

  tbody.innerHTML = "";

  reservas.forEach((reserva) => {
    tbody.innerHTML += `

<tr>

<td>${reserva.hospede}</td>

<td>
${new Date(reserva.data_entrada).toLocaleDateString()}
</td>

<td>
${new Date(reserva.data_saida).toLocaleDateString()}
</td>

<td>

<button
class="excluir"
onclick="
deletarReserva(
${reserva.id}
)">
Excluir
</button>

</td>

</tr>

`;
  });
}

function abrirModalReserva() {
  document.getElementById("modalReserva").style.display = "flex";
}

function fecharModalReserva() {
  document.getElementById("modalReserva").style.display = "none";
}

async function salvarReserva() {
  const novaReserva = {
    hospede: document.getElementById("hospede").value,

    data_entrada: document.getElementById("entrada").value,

    data_saida: document.getElementById("saida").value,

    quarto_id: Number(quarto_id),
  };

  await fetch(url + "/cadastrar", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(novaReserva),
  });

  fecharModalReserva();

  carregarReservas();
}

async function deletarReserva(id) {
  const confirmar = confirm("Deseja excluir a reserva?");

  if (!confirmar) return;

  await fetch(url + "/excluir/" + id, {
    method: "DELETE",
  });

  carregarReservas();
}

function voltar() {
  window.location.href = "index.html";
}
