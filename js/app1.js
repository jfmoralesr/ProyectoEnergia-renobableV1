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

        data: {

            labels: paises,

            datasets: [
                {
                    label: "Solar",
                    data: solar
                },
                {
                    label: "Eólica",
                    data: eolica
                },
                {
                    label: "Hidráulica",
                    data: hidraulica
                }
            ]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false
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

        type:"pie",

        data:{

            labels:[
                "Solar",
                "Eólica",
                "Hidráulica"
            ],

            datasets:[{
                data:[
                    totalSolar,
                    totalEolica,
                    totalHidraulica
                ]
            }]
        },

        options:{
            responsive:true,
            maintainAspectRatio:false
        }

    });
}