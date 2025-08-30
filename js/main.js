// === Primer canvas: cuadrado centrado ===
var canvas1 = document.getElementById("canvas1");
var ctx1 = canvas1.getContext("2d");

var canvasWidth = canvas1.width;
var canvasHeight = canvas1.height;

var squareSize = 100;

var x = (canvasWidth - squareSize) / 2;
var y = (canvasHeight - squareSize) / 2;

ctx1.fillStyle = "#FFB6C1"; // rosa claro
ctx1.fillRect(x, y, squareSize, squareSize);

// === Segundo canvas: usando rectangulos ===
function drawRect() {
  const canvas2 = document.getElementById("canvas2");
  if (canvas2.getContext) {
    const ctx2 = canvas2.getContext("2d");

    ctx2.fillStyle = "#FF69B4"; // rosa fuerte
    ctx2.fillRect(25, 25, 100, 100);

    ctx2.clearRect(45, 45, 60, 60);

    ctx2.strokeStyle = "#ff009dff"; // violeta
    ctx2.lineWidth = 3;
    ctx2.strokeRect(50, 50, 50, 50);
  }
}
drawRect();

// === Tercer canvas: triangulo relleno simple ===
function drawTriangle() {
  const canvas3 = document.getElementById("canvas3");
  if (canvas3.getContext) {
    const ctx3 = canvas3.getContext("2d");

    ctx3.fillStyle = "#DB7093"; // rosa pálido oscuro
    ctx3.beginPath();
    ctx3.moveTo(75, 50);
    ctx3.lineTo(100, 75);
    ctx3.lineTo(100, 25);
    ctx3.fill();
  }
}
drawTriangle();

// === Cuarto canvas: carita ===
function drawFace() {
  const canvas4 = document.getElementById("canvas4");
  if (canvas4.getContext) {
    const ctx4 = canvas4.getContext("2d");

    ctx4.strokeStyle = "#FF1493"; // rosa intenso
    ctx4.lineWidth = 2;
    ctx4.beginPath();
    ctx4.arc(75, 75, 50, 0, Math.PI * 2, true);
    ctx4.moveTo(110, 75);
    ctx4.arc(75, 75, 35, 0, Math.PI, false);
    ctx4.moveTo(65, 65);
    ctx4.arc(60, 65, 5, 0, Math.PI * 2, true);
    ctx4.moveTo(95, 65);
    ctx4.arc(90, 65, 5, 0, Math.PI * 2, true);
    ctx4.stroke();
  }
}
drawFace();

// === Quinto canvas: dos triangulos (relleno y contorno) ===
function drawTriangles() {
  const canvas5 = document.getElementById("canvas5");
  if (canvas5.getContext) {
    const ctx5 = canvas5.getContext("2d");

    ctx5.fillStyle = "#FF69B4"; // rosa fuerte
    ctx5.beginPath();
    ctx5.moveTo(25, 25);
    ctx5.lineTo(105, 25);
    ctx5.lineTo(25, 105);
    ctx5.fill();

    ctx5.strokeStyle = "#BA55D3"; // morado medio
    ctx5.beginPath();
    ctx5.moveTo(125, 125);
    ctx5.lineTo(125, 45);
    ctx5.lineTo(45, 125);
    ctx5.closePath();
    ctx5.stroke();
  }
}
drawTriangles();

// === 6. Arcos en patron ===
function drawArcs() {
  const canvas6 = document.getElementById("canvas6");
  if (canvas6.getContext) {
    const ctx6 = canvas6.getContext("2d");

    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 3; j++) {
        ctx6.beginPath();
        const x = 25 + j * 50;
        const y = 25 + i * 50;
        const radius = 20;
        const startAngle = 0;
        const endAngle = Math.PI + (Math.PI * j) / 2;
        const counterclockwise = i % 2 !== 0;

        ctx6.arc(x, y, radius, startAngle, endAngle, counterclockwise);

        ctx6.strokeStyle = "#FF00FF"; // fucsia
        ctx6.fillStyle = "#aa00ffff"; // dorado contraste
        if (i > 1) {
          ctx6.fill();
        } else {
          ctx6.stroke();
        }
      }
    }
  }
}
drawArcs();

// === 7. Curvas cuadraticas ===
function drawQuadratic() {
  const canvas7 = document.getElementById("canvas7");
  if (canvas7.getContext) {
    const ctx7 = canvas7.getContext("2d");

    ctx7.strokeStyle = "#C71585"; // rosa oscuro
    ctx7.lineWidth = 3;
    ctx7.beginPath();
    ctx7.moveTo(75, 25);
    ctx7.quadraticCurveTo(25, 25, 25, 62.5);
    ctx7.quadraticCurveTo(25, 100, 50, 100);
    ctx7.quadraticCurveTo(50, 120, 30, 125);
    ctx7.quadraticCurveTo(60, 120, 65, 100);
    ctx7.quadraticCurveTo(125, 100, 125, 62.5);
    ctx7.quadraticCurveTo(125, 25, 75, 25);
    ctx7.stroke();
  }
}
drawQuadratic();

// === 8. Curvas cubicas ===
function drawCubic() {
  const canvas8 = document.getElementById("canvas8");
  if (canvas8.getContext) {
    const ctx8 = canvas8.getContext("2d");

    ctx8.fillStyle = "#FF69B4"; // rosa fuerte
    ctx8.beginPath();
    ctx8.moveTo(75, 40);
    ctx8.bezierCurveTo(75, 37, 70, 25, 50, 25);
    ctx8.bezierCurveTo(20, 25, 20, 62.5, 20, 62.5);
    ctx8.bezierCurveTo(20, 80, 40, 102, 75, 120);
    ctx8.bezierCurveTo(110, 102, 130, 80, 130, 62.5);
    ctx8.bezierCurveTo(130, 62.5, 130, 25, 100, 25);
    ctx8.bezierCurveTo(85, 25, 75, 37, 75, 40);
    ctx8.fill();
  }
}
drawCubic();

// === 9. Figura compleja con roundedRect y detalles ===
function drawComplex() {
  const canvas9 = document.getElementById("canvas9");
  if (canvas9.getContext) {
    const ctx9 = canvas9.getContext("2d");

    ctx9.strokeStyle = "#FF1493"; // rosa intenso

    roundedRect(ctx9, 12, 12, 150, 150, 15);
    roundedRect(ctx9, 19, 19, 150, 150, 9);
    roundedRect(ctx9, 53, 53, 49, 33, 10);
    roundedRect(ctx9, 53, 119, 49, 16, 6);
    roundedRect(ctx9, 135, 53, 49, 33, 10);
    roundedRect(ctx9, 135, 119, 25, 49, 10);

    ctx9.fillStyle = "#FF69B4"; // rosa fuerte
    ctx9.beginPath();
    ctx9.arc(37, 37, 13, Math.PI / 7, -Math.PI / 7, false);
    ctx9.lineTo(31, 37);
    ctx9.fill();

    ctx9.fillStyle = "#DA70D6"; // orquídea
    for (let i = 0; i < 8; i++) {
      ctx9.fillRect(51 + i * 16, 35, 4, 4);
    }

    for (let i = 0; i < 6; i++) {
      ctx9.fillRect(115, 51 + i * 16, 4, 4);
    }

    for (let i = 0; i < 8; i++) {
      ctx9.fillRect(51 + i * 16, 99, 4, 4);
    }

    ctx9.fillStyle = "#FF69B4"; // rosa
    ctx9.beginPath();
    ctx9.moveTo(83, 116);
    ctx9.lineTo(83, 102);
    ctx9.bezierCurveTo(83, 94, 89, 88, 97, 88);
    ctx9.bezierCurveTo(105, 88, 111, 94, 111, 102);
    ctx9.lineTo(111, 116);
    ctx9.lineTo(106.333, 111.333);
    ctx9.lineTo(101.666, 116);
    ctx9.lineTo(97, 111.333);
    ctx9.lineTo(92.333, 116);
    ctx9.lineTo(87.666, 111.333);
    ctx9.lineTo(83, 116);
    ctx9.fill();

    ctx9.fillStyle = "white";
    ctx9.beginPath();
    ctx9.moveTo(91, 96);
    ctx9.bezierCurveTo(88, 96, 87, 99, 87, 101);
    ctx9.bezierCurveTo(87, 103, 88, 106, 91, 106);
    ctx9.bezierCurveTo(94, 106, 95, 103, 95, 101);
    ctx9.bezierCurveTo(95, 99, 94, 96, 91, 96);
    ctx9.moveTo(103, 96);
    ctx9.bezierCurveTo(100, 96, 99, 99, 99, 101);
    ctx9.bezierCurveTo(99, 103, 100, 106, 103, 106);
    ctx9.bezierCurveTo(106, 106, 107, 103, 107, 101);
    ctx9.bezierCurveTo(107, 99, 106, 96, 103, 96);
    ctx9.fill();

    ctx9.fillStyle = "black";
    ctx9.beginPath();
    ctx9.arc(101, 102, 2, 0, Math.PI * 2, true);
    ctx9.fill();

    ctx9.beginPath();
    ctx9.arc(89, 102, 2, 0, Math.PI * 2, true);
    ctx9.fill();
  }
}

// funcion auxiliar
function roundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x, y + radius);
  ctx.arcTo(x, y + height, x + radius, y + height, radius);
  ctx.arcTo(x + width, y + height, x + width, y + height - radius, radius);
  ctx.arcTo(x + width, y, x + width - radius, y, radius);
  ctx.arcTo(x, y, x, y + radius, radius);
  ctx.stroke();
}
drawComplex();

// === 10. Path2D ejemplos basicos ===
function drawPath2D() {
  const canvas10 = document.getElementById("canvas10");
  if (canvas10.getContext) {
    const ctx10 = canvas10.getContext("2d");

    const rectangle = new Path2D();
    rectangle.rect(10, 10, 50, 50);

    const circle = new Path2D();
    circle.arc(100, 35, 25, 0, 2 * Math.PI);

    ctx10.strokeStyle = "#ff00b3ff"; // violeta
    ctx10.fillStyle = "#FFB6C1"; // rosa claro
    ctx10.stroke(rectangle);
    ctx10.fill(circle);
  }
}
drawPath2D();

// === 11. Path2D a partir de un SVG path ===
function drawPathSVG() {
  const canvas11 = document.getElementById("canvas11");
  if (canvas11.getContext) {
    const ctx11 = canvas11.getContext("2d");

    const p = new Path2D("M10 10 h 80 v 80 h -80 Z");
    ctx11.strokeStyle = "#C71585"; // rosa oscuro
    ctx11.lineWidth = 3;
    ctx11.stroke(p);
  }
}
drawPathSVG();