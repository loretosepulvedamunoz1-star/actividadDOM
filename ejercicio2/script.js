document.getElementById("btnAplicar").addEventListener("click", function() {
  const color = document.getElementById("color").value;
  document.getElementById("textoLorem").style.backgroundColor = color;
});