// EXEMPLO 01 — textContent
// Atualiza somente o texto do status do agendamento.
const confirmButton = document.querySelector("#confirm-button");
const bookingStatus = document.querySelector("#booking-status");

confirmButton.addEventListener("click", () => {
  bookingStatus.textContent = "Confirmado";
  bookingStatus.classList.remove("pending");
  bookingStatus.classList.add("confirmed");
  confirmButton.textContent = "Agendamento confirmado";
  confirmButton.disabled = true;
  confirmButton.style.opacity = "0.65";
});


// EXEMPLO 02 — innerText
// Lê o texto que está visível na página.
// O elemento com display: none não entra no resultado.
const readButton = document.querySelector("#read-button");
const appointmentSummary = document.querySelector("#appointment-summary");
const innerTextOutput = document.querySelector("#innertext-output");

readButton.addEventListener("click", () => {
  innerTextOutput.textContent = appointmentSummary.innerText;
});


// EXEMPLO 03 — innerHTML
// Insere uma estrutura HTML dentro da área de demonstração.
const createCardButton = document.querySelector("#create-card-button");
const servicePreview = document.querySelector("#service-preview");

let cardCreated = false;

createCardButton.addEventListener("click", () => {
  if (!cardCreated) {
    servicePreview.innerHTML = `
      <div class="service-card">
        <h4>Lavagem Master</h4>
        <p>Limpeza completa do veículo</p>
        <strong>R$ 150,00</strong>
      </div>
    `;
    createCardButton.textContent = "Limpar demonstração";
    cardCreated = true;
  } else {
    servicePreview.innerHTML = '<span class="empty-state">O card aparecerá aqui.</span>';
    createCardButton.textContent = "Criar card de serviço";
    cardCreated = false;
  }
});
