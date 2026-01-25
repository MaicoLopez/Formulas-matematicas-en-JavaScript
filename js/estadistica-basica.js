const lista = [12, 10, 9, 10, 15, 29]

const EstadisticasBasicas = {}

///////////////////// Promedio /////////////////////

// const promedio = [12, 10, 9, 10, 15, 29]
// let suma = 0
// for (let index = 0; index < promedio.length; index++) {
//   console.log('Resultado', promedio[index]);
//     suma += promedio[index]
// }
// for (let numero of promedio) {
//     suma += numero
// }
// resultado = suma / promedio.length
// function sumarTodosElementos(valorAcumulado, nuevoValor) {
//     return valorAcumulado + nuevoValor;
// }
EstadisticasBasicas.calcularPromedio = function calcularPromedio(lista) {
    const sumarTodosElementos = (valorAcumulado, nuevoValor) => valorAcumulado + nuevoValor
    const sumaList = lista.reduce(sumarTodosElementos)
    return sumaList / lista.length
}


// const resultado = calcularPromedio(lista)

// console.log('Promedio', resultado);




///////////////////// Promedio /////////////////////

///////////////////// Impar e Media ////////////////

// Par o in par
// for (let numero of lista) {
//     if (numero % 2 === 1) {
//         console.log("Impar " + numero);
//     }
//     else {
//         console.log("Par " + numero);
//     }
// }

EstadisticasBasicas.esPar = function esPar(lista) {
    return !(lista.length % 2);
}
EstadisticasBasicas.esImpar = function esImpar(lista) {
    return lista.length % 2;
}

EstadisticasBasicas.calcularMediana = function calcularMediana(lista) {
    const listaOrdenada = lista.sort((a, b) => a - b);

    const listEsPar = EstadisticasBasicas.esPar(listaOrdenada)

    if (listEsPar) {
        const indexMitad1Lista = (listaOrdenada.length / 2) - 1
        const indexMitad2Lista = listaOrdenada.length / 2

        listMitades = [listaOrdenada[indexMitad1Lista], listaOrdenada[indexMitad2Lista]]
        return EstadisticasBasicas.calcularPromedio(listMitades)

    } else {
        const indexMitadLista = Math.floor(listaOrdenada.length / 2)
        return listaOrdenada[indexMitadLista]
    }
}

// console.log('Media: ', calcularMediana(lista));

EstadisticasBasicas.ordenarListaBidimensional = function ordenarListaBidimensional(listaDesordenada, i) {
    function ordenarListaSort(valorAcumulado, nuevoValor) {
        return valorAcumulado[i] - nuevoValor[1]
    }
    return listaDesordenada.sort(ordenarListaSort);
}



///////////////////// Impar e Media ////////////////

///////////////////// Moda /////////////////////////
const listaModa = [1, 2, 3, 4, 1, 'a', 'abc', 13, 'abc', 'abc']

EstadisticasBasicas.calcularModa = function calcularModa(lista) {
    const listaCount = {}


    for (let index = 0; index < lista.length; index++) {
        const element = lista[index];
        if (listaCount[element]) {
            listaCount[element] += 1
        } else {
            listaCount[element] = 1
        }

    }


    const listArray = Object.entries(listaCount)
    const listaOrdenada = ordenarListaBidimensional(listArray, 1)
    const listaMaxNumber = listaOrdenada[listaOrdenada.length - 1]
    const moda = listaMaxNumber[0]
    return moda;
}

// console.log('Moda', calcularModa(listaModa));

function solution(obj) {
    const list = []
    const arrayObj = Object.entries(obj);

    for (let item of arrayObj) {
        list.push({ 'id': item[0], 'name': item[1] })
    }
    return list
}

const obj = {
    123: 'Juanito Alcachofa',
    456: 'Juanita Alcaparra',
};

solution(obj);

EstadisticasBasicas.ordenarLista = function ordenarLista(listaDesordenada) {
    function ordenarListaSort(valorAcumulado, nuevoValor) {
        return valorAcumulado - nuevoValor
    }
    return listaDesordenada.sort(ordenarListaSort);
}


///////////////////// Moda /////////////////////////
