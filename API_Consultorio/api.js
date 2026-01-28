const urlApi = "https://equipo5uthh.grupoahost.com/api/get_pacientes.php";

const cargarPacientes = () => {
    const contenedor = document.getElementById("contenedor-pacientes");
    
    contenedor.innerHTML = "<p>⏳ Consultando API...</p>"; 
    console.log("Iniciando petición a: " + urlApi);

    fetch(urlApi)
        .then(respuesta => {
            console.log("Respuesta del servidor recibida. Status:", respuesta.status);
            return respuesta.json();
        })
        .then(data => {
            console.log("Datos crudos recibidos:", data); // Aquí verás todo el objeto JSON

            const lista = data.pacientes; 

            if (!lista) {
                console.error("No encontré la propiedad 'pacientes' en el JSON.");
                contenedor.innerHTML = "<p>Error: Formato de datos incorrecto.</p>";
                return;
            }

            console.log("Lista de pacientes extraída:", lista);
            mostrarPacientes(lista);
        })
        .catch(error => {
            console.error(" Error grave:", error);
            contenedor.innerHTML = "<p style='color:red;'>Error al cargar. Abre la consola (F12) para ver detalles.</p>";
            alert("Algo falló. Revisa la consola (F12).");
        });
}

const mostrarPacientes = (pacientes) => {
    const contenedor = document.getElementById("contenedor-pacientes");
    contenedor.innerHTML = "";

    if (pacientes.length === 0) {
        contenedor.innerHTML = "<p>La lista está vacía.</p>";
        return;
    }

    pacientes.forEach(paciente => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("patient-card");

        const avatarUrl = "https://cdn-icons-png.flaticon.com/512/3059/3059518.png";

        tarjeta.innerHTML = `
            <div class="card-header">
                <img src="${avatarUrl}" alt="Avatar" class="avatar">
                <div class="info">
                    <h3>${paciente.nombre} ${paciente.apellido_paterno}</h3>
                    <span class="badge">${paciente.matricula_o_numero_trabajador || 'S/ID'}</span>
                </div>
            </div>
            <div class="card-body">
                <p><span class="label">Carrera:</span> ${paciente.Carrera || 'N/A'}</p>
                <p><span class="label">Grupo:</span> ${paciente.Grupo || 'N/A'}</p>
                <p><span class="label">Materno:</span> ${paciente.apellido_materno || ''}</p>
            </div>
        `;
        contenedor.appendChild(tarjeta);
    });
}