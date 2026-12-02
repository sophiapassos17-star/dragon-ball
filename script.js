const botao = document.querySelector("#buscar");

botao.addEventListener("click", buscarPersonagem);

async function buscarPersonagem() {
    const nome = document.querySelector("#nome").value.trim();
    const resultado = document.querySelector("#resultado");
    const mensagem = document.querySelector("#mensagem");

    resultado.innerHTML = "";
    mensagem.textContent = "";

    if (nome === "") {
        mensagem.textContent = "Digite o nome de um personagem!";
        return;
    }

    try {
        const resposta = await fetch(
            `https://dragonball-api.com/api/characters?name=${encodeURIComponent(nome)}`
        );

        if (!resposta.ok) {
            throw new Error("Erro ao consultar a API.");
        }

        const dados = await resposta.json();

        const personagem = Array.isArray(dados)
            ? dados.find(p => p.name.toLowerCase() === nome.toLowerCase())
            : dados.items?.find(p => p.name.toLowerCase() === nome.toLowerCase());

        if (!personagem) {
            mensagem.textContent = "Personagem não encontrado!";
            return;
        }

        resultado.innerHTML = `
            <h2>${personagem.name}</h2>

            <img src="${personagem.image}" alt="${personagem.name}">

            <p><strong>Gênero:</strong> ${personagem.gender}</p>
            <p><strong>KI:</strong> ${personagem.ki}</p>
            <p><strong>MAXKI:</strong> ${personagem.maxKi}</p>
            <p><strong>Raça:</strong> ${personagem.race}</p>
            <p><strong>Afiliação:</strong> ${personagem.affiliation}</p>
        `;

    } catch (erro) {
        mensagem.textContent = "Não foi possível buscar o personagem.";
        console.log(erro);
    }
}
