// DECLARAÇÕES DOS ELEMENTOS
const videoElemento = document.getElementById("video");
const canvas = document.getElementById("canvas");
const btnFoto = document.getElementById("btn-foto");

// FUNÇÃO PARA HABILITAR A CÂMERA
async function configurarCamera() {
  try {
    const midia = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "environment" },
      audio: false
    });
    videoElemento.srcObject = midia;
    videoElemento.play();
  } catch (erro) {
    try {
      const midia = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false
      });
      videoElemento.srcObject = midia;
      videoElemento.play();
    } catch (e) {
      console.error(e);
    }
  }
}

// EXECUTA A CÂMERA
configurarCamera();

// TIRAR FOTO E IR PARA DENTRO-AULA-INTELIGENTE
btnFoto.onclick = () => {
  const context = canvas.getContext("2d");

  canvas.width = videoElemento.videoWidth;
  canvas.height = videoElemento.videoHeight;

  context.drawImage(videoElemento, 0, 0, canvas.width, canvas.height);

  const imagemBase64 = canvas.toDataURL("image/png");
  sessionStorage.setItem("fotoAulaInteligente", imagemBase64);

  window.location.href = "../dentro-aula-inteligente/dentro-aula-inteligente.html";
};
