document.getElementById("btnCalcular").addEventListener("click", function() {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);

  const suma = num1 + num2;
  const resta = num1 - num2;
  const multi = num1 * num2;
  const divi = num1 / num2;
  const total = suma + resta + multi + divi;

  const resultado = `
    ${num1} + ${num2} = ${suma}<br>
    ${num1} - ${num2} = ${resta}<br>
    ${num1} * ${num2} = ${multi}<br>
    ${num1} / ${num2} = ${divi}<br><br>
    La suma de los resultados es ${total}
  `;

  document.getElementById("resultado3").innerHTML = resultado;
});