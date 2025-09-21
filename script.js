const btnFinalizar = document.getElementById("finalizarBtn");
const form = document.getElementById("quizForm");
const resultado = document.getElementById("resultado");
const personagemImg = document.getElementById("personagemImg");
const personagemNome = document.getElementById("personagemNome");
const personagemJargao = document.getElementById("personagemJargao");

    btnFinalizar.addEventListener("click", () => {
    let pontos = { ironman: 0, doctor: 0, capitao: 0 };

    // percorre todas as respostas
    const respostas = form.querySelectorAll("input[type=radio]:checked");
    respostas.forEach((resp) => {
        pontos[resp.value]++;
    });

    // verifica qual personagem teve mais pontos
    let vencedor = Object.keys(pontos).reduce((a, b) =>
        pontos[a] > pontos[b] ? a : b
    );

    // define os resultados
    let personagem = {
        ironman: {
            nome: "Homem de Ferro",
            jargao: "Gênio, Playboy, Bilionário e Filantropo.",
            img: "fotos/Iron Man.jfif"
        },
        doctor: {
            nome: "Doutor Estranho",
            jargao: "Rei dos Magos.",
            img: "fotos/doctor strange.jfif"
        },
        capitao: {
            nome: "Capitão América",
            jargao: "Eu posso fazer isso o dia todo.",
            img: "fotos/capitaoamerica.jfif"
        }
    };

    // esconde o formulário e mostra o resultado
    form.style.display = "none";
    resultado.classList.remove("hidden");
    personagemImg.src = personagem[vencedor].img;
    personagemNome.innerText = personagem[vencedor].nome;
    personagemJargao.innerText = personagem[vencedor].jargao;
});
