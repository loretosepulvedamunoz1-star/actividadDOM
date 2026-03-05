document.getElementById("btnInvertir").addEventListener("click", function() {
  const texto = document.getElementById("texto").value;
  const invertido = texto.split("").reverse().join("");
  document.getElementById("resultado4").textContent = invertido;
});