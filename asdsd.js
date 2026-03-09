
function iniciarDownloadsAutomaticos(start) {
 const TEMPO_ENTRE_DOWNLOADS = 60;

  let atual = start;
  let contadorInterval;

  function proximo() {
    const botao = document.querySelector(
      `button[onclick="downloadTrack(${atual})"]`
    );

    if (!botao) {
      console.log("✅ Todos os downloads finalizados.");
      return;
    }

    console.log(`⬇️ Iniciando downloadTrack(${atual})`);
    botao.click();

    let restante = TEMPO_ENTRE_DOWNLOADS;
    console.log(`⏳ Próximo download em ${restante}s`);

    contadorInterval = setInterval(() => {
      restante--;
      if (restante > 0) {
        console.log(`⏳ Faltam ${restante}s para o próximo download`);
      } else {
        clearInterval(contadorInterval);
        atual++;
        proximo();
      }
    }, 1000);
  }

  proximo();
}
