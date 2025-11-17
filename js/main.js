
// AREA DE MEDIO AMBIENTE


// 1. IF - Calidad del aire AQI
function aqi() {
    let valor = Number(prompt("Ingrese el valor AQI"));
    let res = "";

    if (valor <= 50) res = "Bueno";
    else if (valor <= 100) res = "Moderado";
    else if (valor <= 150) res = "Dañino para sensibles";
    else if (valor <= 200) res = "Dañino";
    else if (valor <= 300) res = "Muy dañino";
    else res = "Peligroso";

    document.getElementById("aire").innerText = res;
}

// 2. FOR - Niveles de ruido
function ruido() {
    let n = Number(prompt("¿Cuántas mediciones desea registrar?"));
    let suma = 0;
    let texto = "";

    for (let i = 1; i <= n; i++) {
        let db = Number(prompt("Ingrese medición " + i + " en dB:"));
        suma += db;
        texto += db + " dB | ";
    }

    let prom = suma / n;

    document.getElementById("db").innerText = texto;
    document.getElementById("promedio").innerText = prom.toFixed(2);
}

// 3. WHILE - Focos de calor > 45°
function focos() {
    let temp;
    let contador = 0;

    temp = Number(prompt("Ingrese temperatura (0 para terminar): "));

    while (temp !== 0) {
        if (temp > 45) contador++;
        temp = Number(prompt("Ingrese temperatura (0 para terminar): "));
    }

    document.getElementById("temp").innerText = contador;
}

// 4. SWITCH - Tipo de residuo
function residuo() {
    let cod = Number(prompt("Ingrese código del 1 al 4"));
    let tipo = "";

    switch (cod) {
        case 1: tipo = "Orgánico"; break;
        case 2: tipo = "Plástico"; break;
        case 3: tipo = "Papel/Cartón"; break;
        case 4: tipo = "Vidrio"; break;
        default: tipo = "Código inválido"; break;
    }

    document.getElementById("res").innerText = tipo;
}

// 5. DO WHILE - Niveles del río
function moni() {
    let nivel;
    let alerta = "No superó los 3 metros";

    do {
        nivel = Number(prompt("Ingrese nivel del río en metros:"));
        if (nivel > 3) alerta = "Superó los 3 metros con " + nivel + " m";
        var seguir = prompt("¿Desea continuar? si/no");
    } while (seguir.toLowerCase() === "si");

    document.getElementById("rio").innerText = alerta;
}




// AREA DE SALUD


// 1. IF - Presión arterial
function pres() {
    let sis = Number(prompt("Ingrese presión sistólica"));
    let dia = Number(prompt("Ingrese presión diastólica"));
    let clas = "";

    if (sis < 120 && dia < 80) clas = "Normal";
    else if (sis < 130 && dia < 80) clas = "Elevada";
    else if (sis <= 139 || dia <= 89) clas = "Hipertensión Grado 1";
    else clas = "Hipertensión Grado 2";

    document.getElementById("presiar").innerText = clas;
}

// 2. FOR - Temperaturas pacientes
function temp() {
    let n = Number(prompt("¿Cuántos pacientes?"));
    let suma = 0;

    for (let i = 1; i <= n; i++) {
        let t = Number(prompt("Temperatura del paciente " + i));
        suma += t;
    }

    let prom = suma / n;

    document.getElementById("temppr").innerText = prom.toFixed(2);
}

// 3. WHILE - Pacientes con fiebre ≥ 38°
function fieb() {
    let temp = Number(prompt("Ingrese temperatura (0 para terminar)"));
    let cont = 0;

    while (temp !== 0) {
        if (temp >= 38) cont++;
        temp = Number(prompt("Ingrese temperatura (0 para terminar)"));
    }

    document.getElementById("fie").innerText = cont;
}

// 4. SWITCH - TRIAGE
function tipo() {
    let c = Number(prompt("Ingrese código 1-4"));
    let tri = "";

    switch (c) {
        case 1: tri = "Rojo - Emergencia"; break;
        case 2: tri = "Amarillo - Urgente"; break;
        case 3: tri = "Verde - No Urgente"; break;
        case 4: tri = "Azul - Consulta menor"; break;
        default: tri = "Código inválido"; break;
    }

    document.getElementById("triag").innerText = tri;
}

// 5. DO WHILE - Saturación SpO2
function medi() {
    let sat;
    let texto = "";

    do {
        sat = Number(prompt("Ingrese saturación SpO2:"));
        texto += sat + "% | ";
        var seguir = prompt("¿Desea ingresar otra? si/no");
    } while (seguir.toLowerCase() === "si");

    document.getElementById("mds").innerText = texto;
}




// AREA DE ASTRONOMIA


// 1. IF - Brillo estelar
function bri() {
    let mag = Number(prompt("Ingrese magnitud aparente"));
    let clas = "";

    if (mag <= 0) clas = "Extremadamente brillante";
    else if (mag <= 2) clas = "Muy brillante";
    else if (mag <= 4) clas = "Brillante";
    else if (mag <= 6) clas = "Débil";
    else clas = "No visible";

    document.getElementById("brilo").innerText = clas;
}

// 2. FOR - Distancias planetas
function dist() {
    let n = Number(prompt("¿Cuántas distancias registrará?"));
    let suma = 0;

    for (let i = 1; i <= n; i++) {
        let d = Number(prompt("Ingrese distancia " + i + " en millones de km:"));
        suma += d;
    }

    let prom = suma / n;

    document.getElementById("dp").innerText = prom.toFixed(2) + " millones km";
}

// 3. WHILE - Cráteres > 50 km
function crater() {
    let diam = Number(prompt("Ingrese diámetro (0 para terminar)"));
    let cont = 0;

    while (diam !== 0) {
        if (diam > 50) cont++;
        diam = Number(prompt("Ingrese diámetro (0 para terminar)"));
    }

    document.getElementById("ct").innerText = cont;
}

// 4. SWITCH - Cuerpo celeste
function celeste() {
    let c = Number(prompt("Código del 1 al 5"));
    let tipo = "";

    switch (c) {
        case 1: tipo = "Estrella"; break;
        case 2: tipo = "Planeta"; break;
        case 3: tipo = "Cometa"; break;
        case 4: tipo = "Asteroide"; break;
        case 5: tipo = "Galaxia"; break;
        default: tipo = "Código inválido"; break;
    }

    document.getElementById("cc").innerText = tipo;
}

// 5. DO WHILE - Niveles de luz
function luz() {
    let lux;
    let texto = "";
    let mensaje = "";

    do {
        lux = Number(prompt("Ingrese nivel de luz (lux):"));
        texto += lux + " lux | ";
        if (lux < 5) mensaje = "Noche profunda";
        var seguir = prompt("¿Desea continuar? si/no");
    } while (seguir.toLowerCase() === "si");

    document.getElementById("ndl").innerText = mensaje;
}
