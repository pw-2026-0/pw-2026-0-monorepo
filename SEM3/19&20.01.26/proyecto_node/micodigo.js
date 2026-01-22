console.log("Hola PW")

const numeros = [1,2,3,4]
// const numerosClon = [1,2,3,4,10]
numerosClon = [...numeros,10] // spread operator
    //con ...numeros traes a todo de forma funcional

console.log(numeros)
console.log(numerosClon)

// numeros.push(10)

// numeros = null eso no se puede hacer

const persona = {
    nombre : "Pepe",
    edad : 20
}

// persona.edad = 21

const persona2 = {
    ...persona,
    edad: 21
}

console.log(persona)
console.log(persona2)