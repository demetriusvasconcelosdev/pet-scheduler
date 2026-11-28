const date = document.querySelector("#day"),
  form = document.querySelector("form"),
  agenda = document.querySelector("section");
date.value = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10);
const visits = JSON.parse(localStorage.visits || "[]");
function render() {
  localStorage.visits = JSON.stringify(visits);
  const today = visits
    .filter((v) => v.date === date.value)
    .sort((a, b) => a.time.localeCompare(b.time));
  agenda.replaceChildren(
    ...today.map((v) => {
      const row = document.createElement("article"),
        btn = document.createElement("button");
      btn.textContent = "Cancelar";
      btn.onclick = () => {
        visits.splice(visits.indexOf(v), 1);
        render();
      };
      row.append(
        v.time + " • " + v.pet + " / " + v.service,
        document.createElement("p"),
        v.tutor + " · " + v.phone,
        document.createElement("p"),
        btn,
      );
      return row;
    }),
  );
  if (!today.length) agenda.textContent = "Nenhum atendimento para este dia.";
}
form.onsubmit = (e) => {
  e.preventDefault();
  const v = { date: date.value, ...Object.fromEntries(new FormData(form)) };
  const out = form.querySelector("output");
  if (!v.date || visits.some((x) => x.date === v.date && x.time === v.time)) {
    out.textContent = "Escolha uma data e um horário livre.";
    return;
  }
  visits.push(v);
  form.reset();
  out.textContent = "Agendado";
  render();
};
date.onchange = render;
render();
