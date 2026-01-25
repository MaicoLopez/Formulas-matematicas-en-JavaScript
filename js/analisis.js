console.log(salarios);


//Analisis personal para juanita

function encontrarPersona(persona) {
    return salarios.find((salario) => {
        return salario.name === persona
    })
}

function medianaPorPersona(nombrePersona) {
    const trabajos = encontrarPersona(nombrePersona).trabajos
    const salarios = trabajos.map((s) => {
        return s.salario
    })
    const mediana = EstadisticasBasicas.calcularMediana(salarios)
    return mediana
}

function proyeccionPorPersona(nombrePersona) {
    const trabajos = encontrarPersona(nombrePersona).trabajos
    let procentajesCrecimiento = [];

    for (let i = 1; i < trabajos.length; i++) {
        const salarioActual = trabajos[i].salario
        const salarioPasado = trabajos[i - 1].salario
        const crecimineto = salarioActual - salarioPasado
        const procentajeCrecimiento = crecimineto / salarioPasado
        procentajesCrecimiento.push(procentajeCrecimiento)
    }
    const medianaPorcentajesCrecimiento = EstadisticasBasicas.calcularMediana(procentajesCrecimiento)

    const ultimoSalario = trabajos[trabajos.length - 1].salario
    const aumento = ultimoSalario * medianaPorcentajesCrecimiento

    return ultimoSalario + aumento
}

const empresas = {};

for (persona of salarios) {
    for (trabajo of persona.trabajos) {
        if (!empresas[trabajo.empresa]) {
            empresas[trabajo.empresa] = {};
        }

        if (!empresas[trabajo.empresa][trabajo.year]) {
            empresas[trabajo.empresa][trabajo.year] = [];
        }

        empresas[trabajo.empresa][trabajo.year].push(trabajo.salario);
    }
}

calcularMedianaEmpresaYear = (empresa, year) => {
    if (!empresas[empresa]) {
        console.warn('La empresa no existe');
        return;
    } else if (!empresas[empresa][year]) {
        console.warn('La empresa no dio salarios ese año');
        return;
    } else {
        return EstadisticasBasicas.calcularMediana(empresas[empresa][year]);
    }
}

// console.log(calcularMedianaEmpresaYear('Freelance', 2020));

function proyeccionPorEmpresa(empresa) {
    if (!empresas[empresa]) {
        console.warn('La empresa no existe');
        return;
    }

    const años = Object.keys(empresas[empresa]);
    let medianaPorAño = [];

    for (año of años) {
        const mediana = EstadisticasBasicas.calcularMediana(empresas[empresa][año]);
        medianaPorAño.push({
            año,
            mediana
        });
    }

    let procentajesCrecimiento = [];

    for (let i = 1; i < medianaPorAño.length; i++) {
        const salarioActual = medianaPorAño[i].mediana;
        const salarioPasado = medianaPorAño[i - 1].mediana;
        const crecimineto = salarioActual - salarioPasado;
        const procentajeCrecimiento = crecimineto / salarioPasado;
        procentajesCrecimiento.push(procentajeCrecimiento);
    }

    const medianaPorcentajesCrecimiento = EstadisticasBasicas.calcularMediana(procentajesCrecimiento);

    const ultimoMediana = medianaPorAño[medianaPorAño.length - 1].mediana;
    const aumento = ultimoMediana * medianaPorcentajesCrecimiento;

    return ultimoMediana + aumento;
}

// console.log(proyeccionPorEmpresa('Industrias Mokepon'));

function proyeccionGeneral() {
    const listaMedianas = salarios.map(
        persona => medianaPorPersona(persona.name)
    );

    const medianaGeneral = EstadisticasBasicas.calcularMediana(listaMedianas);
    return medianaGeneral;
}

// console.log({
//     medianaGeneral: proyeccionGeneral(),
// });

function medianaTop10General() {
    const listaMedianas = salarios.map(
        persona => medianaPorPersona(persona.name),
    );

    const medianasOrdenadas = EstadisticasBasicas.ordenarLista(listaMedianas);

    const cantidad = medianasOrdenadas.length / 10;
    const limite = listaMedianas.length - cantidad;

    const top10 = medianasOrdenadas.slice(limite, medianasOrdenadas.length);

    const medianaTop10 = EstadisticasBasicas.calcularMediana(top10);

    return medianaTop10;
}

// console.log({
//     medianaTop10: medianaTop10General(),
// });
