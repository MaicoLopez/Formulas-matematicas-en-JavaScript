
const form = document.getElementById('Descuentos');
const errorMessages = document.getElementById("errorMessages");
const resultado = document.getElementById("resultado");


form.addEventListener('submit', function (event) {
    event.preventDefault()
    const precio = document.getElementById('precio').value;
    const descuento = document.getElementById('descuento').value;

    errorMessages.textContent = "";
    resultado.hidden = true;

    const descuentos =
    {
        code1: 25,
        code2: 50,
        code3: 75,
    }

    function aplicarDecuento(precio, descuento) {
        return precio - (precio * (descuento / 100))
    }


    if (!precio || !descuento) {
        errorMessages.textContent = "Registrar todos los campos";
        return
    }
    if (!descuentos.hasOwnProperty(descuento)) {
        errorMessages.textContent = "Cupon de descuento incorrecto";
        return
    }

    const porcentaje = descuentos[descuento];
    console.log('porcentaje', porcentaje);

    total = aplicarDecuento(precio, porcentaje);

    document.getElementById('resPrecio').textContent = precio
    document.getElementById('resDescuento').textContent = descuento
    document.getElementById('res').textContent = total
    resultado.hidden = false;

    form.reset()
})



