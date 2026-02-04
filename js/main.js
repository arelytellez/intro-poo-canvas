/**********************************************************
 * OBTENCIÓN DE LOS ELEMENTOS CANVAS DEL DOCUMENTO HTML
 * Cada canvas se identifica por su ID en el documento.
 **********************************************************/
const canvasOOP = document.getElementById("canvasOOP");       // Canvas para círculo centrado
const canvasRandom = document.getElementById("canvasRandom"); // Canvas para círculo aleatorio
const canvasMultiple = document.getElementById("canvasMultiple"); // Canvas para múltiples círculos

/**********************************************************
 * CREACIÓN DE LOS CONTEXTOS 2D PARA DIBUJAR EN CADA CANVAS
 * El contexto es el "lienzo" sobre el cual se dibuja.
 **********************************************************/
const ctx = canvasOOP.getContext("2d");
const ctxRandom = canvasRandom.getContext("2d");
const ctxMultiple = canvasMultiple.getContext("2d");

/**********************************************************
 * CONFIGURACIÓN DEL TAMAÑO DE LOS CANVAS
 * Se define ancho y alto en píxeles.
 **********************************************************/
canvasOOP.height = 200;
canvasOOP.width = 300;
canvasRandom.height = 200;
canvasRandom.width = 300;
canvasMultiple.height = 200;
canvasMultiple.width = 300;

/**********************************************************
 * CONFIGURACIÓN DEL COLOR DE FONDO DE CADA CANVAS
 **********************************************************/
canvasOOP.style.background = "#ff8";      // Amarillo claro
canvasRandom.style.background = "#e6f7f6"; // Verde agua
canvasMultiple.style.background = "#fcfb97"; // Amarillo pastel

/**********************************************************
 * DEFINICIÓN DE LA CLASE CIRCLE
 * Representa un círculo que puede dibujarse en un canvas.
 **********************************************************/
class Circle {
  /**
   * Constructor de la clase Circle
   * @param {number} x - Posición X del círculo (centro)
   * @param {number} y - Posición Y del círculo (centro)
   * @param {number} radius - Radio del círculo
   * @param {string} color - Color del borde
   * @param {string|number} text - Texto dentro del círculo
   * @param {string} backcolor - Color de relleno
   * @param {number} ancho_linea - Grosor del borde
   */
  constructor(x, y, radius, color, text, backcolor, ancho_linea) {
    this.posX = x;
    this.posY = y;
    this.radius = radius;
    this.color = color;
    this.text = text;
    this.backcolor = backcolor;
    this.ancho_linea = ancho_linea;
  }

  /**
   * Método para dibujar el círculo en el canvas
   * @param {CanvasRenderingContext2D} context - El contexto donde se dibuja
   */
  draw(context) {
    context.beginPath(); // Inicia el trazo

    // Dibuja el círculo en la posición indicada
    context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2, false);

    // Rellena el círculo con el color de fondo
    context.fillStyle = this.backcolor;
    context.fill();

    // Dibuja el borde del círculo
    context.lineWidth = this.ancho_linea;
    context.strokeStyle = this.color;
    context.stroke();

    // Configuración del texto dentro del círculo
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "bold 20px cursive";
    context.fillStyle = "white";

    // Dibuja el texto en el centro del círculo
    context.fillText(this.text, this.posX, this.posY);

    context.closePath(); // Cierra el trazo
  }
}

/**********************************************************
 * CÍRCULO CENTRADO (CANVAS OOP)
 * Se dibuja un círculo fijo en el centro del canvas.
 **********************************************************/
let miCirculo = new Circle(
  canvasOOP.width / 2,   // X centrado
  canvasOOP.height / 2,  // Y centrado
  50,                    // Radio
  "rgb(99, 217, 253)",   // Color del borde
  "Arely",               // Texto dentro
  "rgb(245, 66, 233)",   // Color de relleno
  3                      // Grosor del borde
);
miCirculo.draw(ctx);

/**********************************************************
 * CÍRCULO ALEATORIO (CANVAS RANDOM)
 * Se genera un círculo con posición y tamaño aleatorios.
 * IMPORTANTE: Se ajusta la fórmula para que el círculo
 * nunca se dibuje fuera de los límites del canvas.
 **********************************************************/
let randomRadius = Math.floor(Math.random() * 70 + 30); // Radio entre 30 y 100

// Fórmula corregida: asegura que el círculo quede dentro
let randomX = Math.random() * (canvasRandom.width - 2 * randomRadius) + randomRadius;
let randomY = Math.random() * (canvasRandom.height - 2 * randomRadius) + randomRadius;

let miCirculoRandom = new Circle(
  randomX,
  randomY,
  randomRadius,
  "green",               // Color del borde
  "Tec",                 // Texto dentro
  "rgb(83, 186, 52)",    // Color de relleno
  5                      // Grosor del borde
);
miCirculoRandom.draw(ctxRandom);

/**********************************************************
 * MÚLTIPLES CÍRCULOS (CANVAS MULTIPLE)
 * Se generan varios círculos con valores aleatorios.
 * Cada círculo se asegura de estar dentro del canvas.
 **********************************************************/
let arrayCircle = []; // array tipo circulo
for (let i = 0; i < 5; i++) {
  let randomRadius = Math.floor(Math.random() * 10 + 20); // Radio entre 20 y 30

  // Fórmula corregida para evitar que se salga del canvas
  let randomX = Math.random() * (canvasMultiple.width - 2 * randomRadius) + randomRadius;
  let randomY = Math.random() * (canvasMultiple.height - 2 * randomRadius) + randomRadius;

  let miCirculoMultiple = new Circle(
    randomX,
    randomY,
    randomRadius,
    "#9e500d",   // Color del borde
    i + 1,       // Texto dentro (número del círculo)
    "#f29a4e",   // Color de relleno
    3            // Grosor del borde
  );

  arrayCircle.push(miCirculoMultiple);
  arrayCircle[i].draw(ctxMultiple);
}