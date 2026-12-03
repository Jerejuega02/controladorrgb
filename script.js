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
	let contador = 1

	colores.forEach(color => {
		coloresElegidos += "color" + str(contador) + "=" + color.value + "&";
		contador++;
	});

    xhr.open("GET", "/update?" + coloresElegidos, true)

    xhr.send();
})

// update?color1=color1.value&color2=...
