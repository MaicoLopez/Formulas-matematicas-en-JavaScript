
console.group('Cuadrado')

const ladoCuadrado = 5;
const perimetroCuadrado = ladoCuadrado * 4;

const areaCuadrado = ladoCuadrado * ladoCuadrado;

function calcularCuadrado(lado) {
    return {
        perimetro: lado * 4,
        area: lado * lado
    }
}

console.log({
    ladoCuadrado,
    perimetroCuadrado,
    areaCuadrado
});

console.log('Resultado: ', calcularCuadrado(6));


console.groupEnd('Cuadrado')

console.group('Triangulo')


const ladoTriangulo1 = 6;
const ladoTriangulo2 = 6;
const baseTriangulo = 4;
const alturaTriangulo = 5.5;

const perimetroTriangulo = ladoTriangulo1 + ladoTriangulo2 + baseTriangulo;

const areaTriangulo = (baseTriangulo * alturaTriangulo) / 2;

console.log({
    ladoTriangulo1,
    ladoTriangulo2,
    baseTriangulo,
    alturaTriangulo,
    perimetroTriangulo,
    areaTriangulo
});

function calcularTriangulo(lado1, lado2, base, altura) {
    return {
        perimetro: lado1 + lado2 + base,
        area: (base * altura) / 2
    }
}


console.log('Resultado: ', calcularTriangulo(ladoTriangulo1, ladoTriangulo2, baseTriangulo, alturaTriangulo));

console.groupEnd('Triangulo')

console.group('Circulo')

const radioCirculo = 3;
const diametroCirculo = radioCirculo * 2;
const PI = 3.1416;

const circunferencia = diametroCirculo * PI
const areaCirculo = (radioCirculo ** 2) * PI

console.log({
    radioCirculo,
    diametroCirculo,
    PI,
    circunferencia,
    areaCirculo,
});


function calcularTriangulo(radio) {
    const diametro = radio * 2
    const radioAlCuadrado = Math.pow(radio, 2);
    return {
        circunferencia: diametro * Math.PI,
        area: radioAlCuadrado * Math.PI,
    }
}

function calcularAlturaTriangulo(lado, base) {
    if (lado == base) {
        console.warn('Este no es un triangulo isoceles');
    }
    else {

        return Math.sqrt((Math.pow(lado, 2)) - (Math.pow(base, 2)) / 4)
    }
}

function calcularAlturaTrianguloEscaleno(lado1, lado2, base) {
    const s = (lado1 + lado2 + base) / 2;
    const area = Math.sqrt(
        s * (s - lado1) * (s - lado2) * (s - base)
    );

    return (2 * area) / base;
}
console.log('Altura:', calcularAlturaTriangulo(6, 6));

console.log('Altura:', calcularAlturaTriangulo(6, 4));

console.log('Altura de un triangulo escaleno:', calcularAlturaTrianguloEscaleno(16, 8, 10));


console.log('Resultado', calcularTriangulo(5));



console.groupEnd('Circulo')
