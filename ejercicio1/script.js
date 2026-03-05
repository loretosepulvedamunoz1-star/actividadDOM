document.getElementById("btnRepetir").addEventListener("click", function() {
  const palabra = document.getElementById("palabra").value;
  const veces = parseInt(document.getElementById("veces").value);
  let resultado = "";

  for (let i = 0; i < veces; i++) {
    resultado += palabra + " ";
  }

  document.getElementById("resultado1").textContent = resultado.trim();
});