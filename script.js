window.setEsp32Connected = (connected) => {
	const status = document.querySelector("#connection-status");
	const label = document.querySelector("#connection-label");
	status.classList.toggle("conectado", connected);
	label.textContent = connected ? "ESP32 conectado" : "ESP32 desconectado";
};

document.getElementById("boton-enviar").addEventListener("click", (event) => {
	event.preventDefault;

	var xhr = new XMLHttpRequest();

	const colores = document.querySelectorAll(".input-color")

	let coloresElegidos = ""

	colores.forEach(color => {
		coloresElegidos += color1.value;
		coloresElegidos += color2.value;
		coloresElegidos += color3.value;
	});

    xhr.open("GET", "/update?coloresElegidos" + element.id + "&state=1", true)

    xhr.send();
})

// update?color1=color1.value&color2=...