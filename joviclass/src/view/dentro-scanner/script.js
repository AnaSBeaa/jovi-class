// Elementos
const imgEl = document.getElementById("foto-previa");
const textoEl = document.getElementById("previa-texto");
const btnSalvar = document.getElementById("btn-salvar");

// Pega imagem salva
const foto = sessionStorage.getItem("fotoScanner");

// Mostra imagem
if (foto !== null && foto !== "") {

  imgEl.src = foto;

  imgEl.onload = () => {
    imgEl.style.display = "block";
    textoEl.style.display = "none";
  };

} else {

  textoEl.innerText = "NENHUMA IMAGEM ENCONTRADA";

}

// Botão salvar
btnSalvar.addEventListener("click", () => {

  if (!foto) {
    alert("Nenhuma imagem para salvar.");
    return;
  }

  const link = document.createElement("a");

  link.href = foto;
  link.download = "scanner-joviclass.png";

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);

});