let chartBar = null;
let chartPie = null;

function calcularHuella() {

    let electricidad =
        parseFloat(document.getElementById("electricidad").value) || 0;

    let km =
        parseFloat(document.getElementById("km").value) || 0;

    let gas =
        parseFloat(document.getElementById("gas").value) || 0;

    let co2Electricidad = electricidad * 0.0004 * 12;
    let co2Km = km * 0.0002 * 12;
    let co2Gas = gas * 0.002 * 12;

    let total =
        co2Electricidad +
        co2Km +
        co2Gas;

    document.getElementById("resultadoHuella").innerHTML =
        `Huella estimada: <strong>${total.toFixed(2)} toneladas CO₂/año</strong>`;
}

function cargarCSV() {

    const archivo =
        document.getElementById("csvFile").files[0];

    if (!archivo) {
        alert("Seleccione un archivo CSV.");
        return;
    }

    Papa.parse(archivo, {

        header: true,
        skipEmptyLines: true,

        complete: function(resultado) {

            mostrarTabla(resultado.data);

            generarGraficos(resultado.data);
        }

    });
}

function mostrarTabla(datos) {

    let tbody =
        document.querySelector("#tablaDatos tbody");

    tbody.innerHTML = "";

    datos.forEach(fila => {

        let tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${fila.Pais}</td>
            <td>${fila.Solar}</td>
            <td>${fila.Eolica}</td>
            <td>${fila.Hidraulica}</td>
        `;

        tbody.appendChild(tr);
    });
}

function generarGraficos(datos) {

    const paises =
        datos.map(d => d.Pais);

    const solar =
        datos.map(d => Number(d.Solar));

    const eolica =
        datos.map(d => Number(d.Eolica));

    const hidraulica =
        datos.map(d => Number(d.Hidraulica));

    const ctxBar =
        document.getElementById("graficoBarras");

    if(chartBar){
        chartBar.destroy();
    }

    chartBar = new Chart(ctxBar, {

        type: "bar",
        plugins:[ChartDataLabels],

        data: {

            labels: paises,

           datasets: [
{
    label: "Solar",
    data: solar,
    backgroundColor: "#FFD54F",
    borderColor: "#FBC02D",
    borderWidth: 1
},
{
    label: "Eólica",
    data: eolica,
    backgroundColor: "#66BB6A",
    borderColor: "#43A047",
    borderWidth: 1
},
{
    label: "Hidráulica",
    data: hidraulica,
    backgroundColor: "#42A5F5",
    borderColor: "#1E88E5",
    borderWidth: 1
}
]
        },

        options:{
    responsive:true,
    maintainAspectRatio:false,

    plugins:{
        datalabels:{
            anchor:'end',
            align:'top',
            color:'#000',
            font:{
                weight:'bold'
            }
        }
    }
}
        

    });

    const totalSolar =
        solar.reduce((a,b)=>a+b,0);

    const totalEolica =
        eolica.reduce((a,b)=>a+b,0);

    const totalHidraulica =
        hidraulica.reduce((a,b)=>a+b,0);

    const ctxPie =
        document.getElementById("graficoPie");

    if(chartPie){
        chartPie.destroy();
    }

   chartPie = new Chart(ctxPie, {

    type: "pie",

    data: {

        labels: [
            "Solar",
            "Eólica",
            "Hidráulica"
        ],

        datasets: [{
            data: [
                totalSolar,
                totalEolica,
                totalHidraulica
            ],

            backgroundColor: [
                "#FFD54F",
                "#66BB6A",
                "#42A5F5"
            ]
        }]
    },

    plugins: [ChartDataLabels],

    options: {

        responsive: true,
        maintainAspectRatio: false,

        plugins: {

            legend: {
                position: "bottom"
            },

            datalabels: {

                color: "#fff",

                font: {
                    weight: "bold",
                    size: 16
                },

                formatter: (value, context) => {

                    const total =
                        context.chart.data.datasets[0].data
                        .reduce((a,b)=>a+b,0);

                    const porcentaje =
                        ((value / total) * 100).toFixed(1);

                    return porcentaje + "%";
                }
            }
        }
    }

});
}
function mostrarEnergia(tipo){

    let contenido = "";

    if(tipo === "solar"){

        contenido = `
        <h2>☀ Energía Solar</h2>

        <img
        src="https://images.unsplash.com/photo-1509391366360-2e959784a276"
        class="imagen-energia">

        <p>
        La energía solar aprovecha la radiación del sol
        para producir electricidad mediante paneles
        fotovoltaicos.
        </p>

        <h3>Ventajas</h3>

        <ul class="lista-beneficios">
            <li>Energía limpia.</li>
            <li>Reduce emisiones de CO₂.</li>
            <li>Bajo mantenimiento.</li>
            <li>Fuente inagotable.</li>
        </ul>
        `;
    }

    if(tipo === "eolica"){

        contenido = `
        <h2>🌬 Energía Eólica</h2>

        <img
        src="https://images.unsplash.com/photo-1466611653911-95081537e5b7"
        class="imagen-energia">

        <p>
        Utiliza la fuerza del viento para mover
        aerogeneradores y producir electricidad.
        </p>

        <h3>Ventajas</h3>

        <ul class="lista-beneficios">
            <li>No genera residuos.</li>
            <li>Reduce combustibles fósiles.</li>
            <li>Alta eficiencia.</li>
            <li>Fuente renovable.</li>
        </ul>
        `;
    }

    if(tipo === "hidraulica"){

        contenido = `
        <h2>💧 Energía Hidráulica</h2>

        <img
        src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e"
        class="imagen-energia">

        <p>
        Utiliza el movimiento del agua para producir
        energía eléctrica mediante turbinas.
        </p>

        <h3>Ventajas</h3>

        <ul class="lista-beneficios">
            <li>Alta capacidad de generación.</li>
            <li>Bajas emisiones.</li>
            <li>Larga vida útil.</li>
            <li>Recurso renovable.</li>
        </ul>
        `;
    }

    document.getElementById("contenidoEnergia").innerHTML =
    contenido;

    document.getElementById("detalleEnergia").style.display =
    "block";
}

function cerrarEnergia(){

    document.getElementById("detalleEnergia").style.display =
    "none";
}