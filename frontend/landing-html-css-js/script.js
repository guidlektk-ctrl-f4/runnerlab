const trainingForm = document.querySelector("#trainingForm");
const trainingResult = document.querySelector("#trainingResult");

trainingForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const distance = Number(document.querySelector("#distance").value);
  const duration = Number(document.querySelector("#duration").value);
  const notes = document.querySelector("#notes").value;

  if (distance <= 0 || duration <= 0) {
    trainingResult.classList.remove("hidden");
    trainingResult.innerHTML = `
      <strong>Error:</strong> introduce una distancia y una duración válidas.
    `;
    return;
  }

  const pace = duration / distance;
  const paceMinutes = Math.floor(pace);
  const paceSeconds = Math.round((pace - paceMinutes) * 60);

  const formattedPace = `${paceMinutes}:${paceSeconds
    .toString()
    .padStart(2, "0")} min/km`;

  const training = {
    distance,
    duration,
    pace: formattedPace,
    notes,
    createdAt: new Date().toLocaleDateString("es-ES"),
  };

  localStorage.setItem("lastTraining", JSON.stringify(training));

  renderTraining(training);

  trainingForm.reset();
});

function renderTraining(training) {
  trainingResult.classList.remove("hidden");

  trainingResult.innerHTML = `
    <h3>Último entrenamiento guardado</h3>
    <p><strong>Fecha:</strong> ${training.createdAt}</p>
    <p><strong>Distancia:</strong> ${training.distance} km</p>
    <p><strong>Duración:</strong> ${training.duration} minutos</p>
    <p><strong>Ritmo medio:</strong> ${training.pace}</p>
    <p><strong>Notas:</strong> ${training.notes || "Sin notas"}</p>
  `;
}

const savedTraining = localStorage.getItem("lastTraining");

if (savedTraining) {
  renderTraining(JSON.parse(savedTraining));
}