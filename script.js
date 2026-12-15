
const botoes = document.querySelectorAll(".botao");

const mensagemTexto = document.getElementById("mensagemTexto");

const botaoOuvir = document.getElementById("botaoOuvir");

let ultimoTexto = "";

// SONS DAS VOGAIS

const sonsVogais = {
    A: "Aaaa",
    E: "Ééé",
    I: "Iiii",
    O: "Óóó",
    U: "Uuuu"
};

// SONS DOS ANIMAIS


const sonsAnimais = {
    cachorro: "sons/cachorro.mp3",
    gato: "sons/gato.mp3",
    vaca: "sons/vaca.mp3",
    pato: "sons/pato.mp3",
    leao: "sons/leao.mp3"
};

let audioAtual = null;

function tocarAnimal(animal) {

    if (audioAtual) {
        audioAtual.pause();
        audioAtual.currentTime = 0;
    }

    const caminho = sonsAnimais[animal];

    if (caminho) {
        audioAtual = new Audio(caminho);

        audioAtual.play().catch(function(erro) {
            console.log("Erro ao reproduzir o áudio:", erro);
        });
    }
}


// FUNÇÃO PARA FALAR

function falar(texto) {

    // Interrompe a fala anterior
    window.speechSynthesis.cancel();

    const fala = new SpeechSynthesisUtterance(texto);

    // Idioma português
    fala.lang = "pt-BR";

    // Velocidade da voz
    fala.rate = 0.75;

    // Tom da voz
    fala.pitch = 1.1;

    // Volume
    fala.volume = 1;

    window.speechSynthesis.speak(fala);
}

// CLICAR NOS BOTÕES

botoes.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const som = botao.dataset.som;

        let texto;

        if (sonsVogais[som]) {

            texto = sonsVogais[som];

        } else if (sonsAnimais[som]) {

            texto = sonsAnimais[som];

        }

        if (texto) {

            ultimoTexto = texto;

            mensagemTexto.textContent =
                "Vamos ouvir? " + texto;

            falar(texto);

        }

    });

});

// OUVIR NOVAMENTE

botaoOuvir.addEventListener("click", function() {

    if (ultimoTexto !== "") {

        falar(ultimoTexto);

    } else {

        falar("Toque em uma figura!");

    }

});
