let intervalo;

function iniciarCountdown() {
  clearInterval(intervalo);

  const input = document.getElementById("target-date").value;
  if (!input) {
    alert("Selecciona una fecha válida");
    return;
  }

  const objetivo = new Date(input).getTime();

  intervalo = setInterval(() => {
    const ahora = new Date().getTime();
    let diff = objetivo - ahora;

    if (diff <= 0) {
      clearInterval(intervalo);
      actualizarDigits(0, 0, 0, 0);
      alert("¡Countdown terminado!");
      return;
    }

    const dias = Math.floor(diff / (1000*60*60*24));
    diff -= dias * 1000 * 60 * 60 * 24;

    const horas = Math.floor(diff / (1000*60*60));
    diff -= horas * 1000 * 60 * 60;

    const minutos = Math.floor(diff / (1000*60));
    diff -= minutos * 1000 * 60;

    const segundos = Math.floor(diff / 1000);

    actualizarDigits(dias, horas, minutos, segundos);
  }, 1000);
}

function actualizarDigits(dias, horas, minutos, segundos) {
  const strDias = String(dias).padStart(2,"0");
  const strHoras = String(horas).padStart(2,"0");
  const strMinutos = String(minutos).padStart(2,"0");
  const strSegundos = String(segundos).padStart(2,"0");

  const valores = [...strDias, ...strHoras, ...strMinutos, ...strSegundos];

  const digits = document.querySelectorAll(".digit");

  digits.forEach((digit, i) => {
    if(digit.textContent !== valores[i]) {
      digit.textContent = valores[i];
      digit.classList.add("change");
      setTimeout(() => digit.classList.remove("change"), 300);
    }
  });
}