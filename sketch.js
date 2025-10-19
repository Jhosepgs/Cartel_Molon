//Declaración de variables

let diametro = 40
let borrarEnCadaFrame = true
let paletasColores = [
 ["#111827","#2563EB","#10B981","#F59E0B","#00d9ffff"],
 ["#0F172A","#22D3EE","#A78BFA","#ff0000ff","#cc00ffff"],
 ["#1F2937","#60A5FA","#FBBF24","#ff00d0ff","#34D399"]
];
let indicePaleta = 0
let modoMultiplicar = false


function setup() {
    const contenedor = document. getElementById("contenedor-p5");
    const lienzo = createCanvas(contenedor.clientWidth, 400);
    lienzo.parent("contenedor-p5")
  createCanvas(windowWidth, 400);
  noStroke();
  background(250);
}
{
// Enlazar botones DOM
 document.getElementById("botonCambiarPaleta").addEventListener("click", cambiarPaleta);
 document.getElementById("botonLimpiar").addEventListener("click", limpiarLienzo);
 document.getElementById("botonGuardar").addEventListener("click", guardarPNG);
}
function windowResized(){
    const contenedor = document. getElementById("contenedor-p5");
  resizeCanvas(contenedor.windowWidth, 400);
  background(250);
}
function cambiarPaleta() {
 indicePaleta = (indicePaleta + 1) % paletasColores.length;
}
function limpiarLienzo() { background(245); }
// guardarPNG() ya lo tenemos del ciclo anterior

function draw(){
  if(borrarEnCadaFrame) background(245, 245, 245, 25);
  //cículo no principal
  fill(30, 130, 255, 200);
  circle(mouseX, mouseY, diametro)
  //anillos
for (let i = 0; i < 8; i++) {
 let angulo = frameCount * 0.02 + i * TAU/8;
 let radio = 60 + 20 * sin(frameCount * 0.03 + i);
 let x = mouseX + cos(angulo) * radio;
 let y = mouseY + sin(angulo) * radio;
 fill(255, 120 + i*12, 180 - i*10, 180);
 circle(x, y, 18);
 }
}function keyPressed() {
 if (key === 'B' || key === 'b') borrarEnCadaFrame = !borrarEnCadaFrame;
 if (key === 'M' || key === 'm') {
 modoMultiplicar = !modoMultiplicar;
 blendMode(modoMultiplicar ? MULTIPLY : BLEND);
 }
 if (key === 'S' || key === 's') guardarPNG(); // foto con tecla
}
function mouseWheel(e) {
 diametro = constrain(diametro + (e.deltaY > 0 ? -4 : 4), 10, 140);
}