const climaForm = document.querySelector(".climaForm");
const ciudadInput = document.querySelector(".ciudadInput");
const resultado = document.querySelector(".resultado");
const apiKey = "9844e9f4e2b1c963e4f388fe6f248f78";

// Pantalla de carga
window.addEventListener("load", function () {
  setTimeout(function () {
    var loader = document.getElementById("loader-container");
    var content = document.getElementById("content");
    if (loader && content) {
      loader.style.display = "none";
      content.style.display = "block";
    }
  }, 1500);
});

// Evento para buscar clima
climaForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const ciudad = ciudadInput.value.trim();

  if (ciudad) {
    try {
      const data = await buscarClima(ciudad);
      mostrarClima(data);
    } catch (error) {
      console.error(error);
      mostrarError("Ciudad no encontrada");
    }
  } else {
    mostrarError("Ingresa una ciudad");
  }
});

async function buscarClima(ciudad) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`;

  const respuesta = await fetch(url);

  if (!respuesta.ok) {
    throw new Error("Ciudad no encontrada");
  }

  return await respuesta.json();
}

function mostrarClima(data) {
  const {
    name: ciudad,
    main: { temp, humidity },
    wind: { speed },
    weather,
  } = data;

  const descripcion = weather[0].description;
  const main = weather[0].main.toLowerCase();

  resultado.textContent = "";
  resultado.style.display = "flex";

  resultado.classList.remove("show");
  setTimeout(() => resultado.classList.add("show"), 50);

  const ciudadDisplay = document.createElement("h1");
  const tempDisplay = document.createElement("h1");
  const humedadDisplay = document.createElement("p");
  const vientoDisplay = document.createElement("p");
  const descripcionDisplay = document.createElement("p");
  const iconDisplay = document.createElement("img");

  ciudadDisplay.textContent = ciudad;
  tempDisplay.textContent = `${temp.toFixed(1)} °C`;
  humedadDisplay.textContent = `Humedad: ${humidity}%`;
  vientoDisplay.textContent = `Viento: ${speed} m/s`;
  descripcionDisplay.textContent = descripcion;

  // Mostrar imagen del clima
  let iconSrc = "img/clear.png";

  if (main.includes("cloud")) iconSrc = "img/clouds.png";
  else if (main.includes("rain")) iconSrc = "img/rain.png";
  else if (main.includes("snow")) iconSrc = "img/snow.png";
  else if (main.includes("thunderstorm")) iconSrc = "img/thunderstorm.png";
  else if (main.includes("mist") || main.includes("fog"))
    iconSrc = "img/mist.png";
  else if (main.includes("clear")) iconSrc = "img/clear.png";

  iconDisplay.src = iconSrc;
  iconDisplay.alt = descripcion;
  iconDisplay.classList.add("icono-clima");

  ciudadDisplay.classList.add("ciudad");
  tempDisplay.classList.add("temperatura");
  descripcionDisplay.classList.add("descripcion");
  humedadDisplay.classList.add("humedad");
  vientoDisplay.classList.add("viento");

  resultado.appendChild(ciudadDisplay);
  resultado.appendChild(iconDisplay);
  resultado.appendChild(tempDisplay);
  resultado.appendChild(descripcionDisplay);
  resultado.appendChild(humedadDisplay);
  resultado.appendChild(vientoDisplay);
}

function mostrarError(mensaje) {
  resultado.textContent = "";
  resultado.style.display = "flex";

  resultado.classList.remove("show");
  setTimeout(() => resultado.classList.add("show"), 50);

  const error = document.createElement("p");
  error.textContent = mensaje;
  error.classList.add("error");

  resultado.appendChild(error);
}

//BOTÓN DE TEMA CON MEMORIA
const toggleButton = document.getElementById("toggle-dark-mode");
const themeIcon = document.getElementById("theme-icon");

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
  themeIcon.innerHTML = `<path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"></path>`;
}

toggleButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeIcon.innerHTML = `<path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"></path>`;
    localStorage.setItem("theme", "dark");
  } else {
    themeIcon.innerHTML = `
      <circle cx="12" cy="12" r="5"></circle>
      <line x1="12" y1="1" x2="12" y2="3"></line>
      <line x1="12" y1="21" x2="12" y2="23"></line>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
      <line x1="1" y1="12" x2="3" y2="12"></line>
      <line x1="21" y1="12" x2="23" y2="12"></line>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    `;
    localStorage.setItem("theme", "light");
  }
});
