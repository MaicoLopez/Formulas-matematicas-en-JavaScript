console.log(salarios);


//Analisis personal para juanita

function encontrarPersona(persona) {
    return salarios.find((salario) => {
        return salario.name === persona
    })
}

function medianaPorPersona(nombrePersona) {
    const trabajos = encontrarPersona(nombrePersona).trabajos
    console.log(trabajos);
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
console.log(proyeccionPorPersona('Juanita'));

