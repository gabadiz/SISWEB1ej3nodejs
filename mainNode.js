const http = require('http');
let x = 1;

const url = require('url');

const diccionario = [
    "sol", "luna", "mar", "montaña", "cielo", "bosque", "río", "puerta",
    "ventana", "llave", "gato", "perro", "ciudad", "camino", "tren", "libro",
    "pluma", "tiempo", "fuego", "agua", "tierra", "viento", "estrella", "nube",
    "hoja", "raiz", "piedra", "isla", "puente", "casa", "puerto", "barco",
    "reloj", "correr", "silla", "mesa", "lago", "playa", "cantar", "voz",
    "sonrisa", "sombra", "luz", "brisa", "sueño", "viaje", "mundo", "campo",
    "jardin", "fruta", "semilla", "horizonte"
];

let contraseña = randomWord();

function randomWord() {
    const resultado = [];
    for(let i = 0; i < x; i++) {
        const indice = Math.floor(Math.random() * diccionario.length);
        resultado.push(diccionario[indice]);
    }
    
    return resultado;
}


const server = http.createServer((req, res) => {
    const numeroQuery = url.parse(req.url, true).query;

    const nueva_x = Number(numeroQuery.x)
    x=nueva_x;
    contraseña = randomWord();

    res.end(`Hola, el numero de palabras es ${nueva_x}. La contraseña es: ${contraseña} 
    (para cambiar la contraseña tienes que editar el url y poner al final ?x=nuevo_numero, ejemplo: http://localhost:3000/?x=20)`);
});





server.listen(3000, () => {
    console.log('Servidor escuchando en el puerto 3000');
});
