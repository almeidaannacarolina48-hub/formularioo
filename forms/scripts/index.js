function validarInscricao() {
    const idade = document.getElementById("idade").value;
    const nivel = document.getElementById("nivel").value;
    const mensagem = document.getElementById("msgInscricao");

    if (idade >= 16 && nivel > 5) {
        mensagem.innerText = "Inscrição aceita. Categoria PRO";
        mensagem.style.color = "green";

    } else if (idade >= 16 && nivel <= 5) {
        mensagem.innerText = "Inscrição aceita. Categoria INICIANTE";
        mensagem.style.color = "blue";

    } else {
        mensagem.innerText = "Inscrição negada. Idade mínima: 16 anos";
        mensagem.style.color = "red";
    }
}

function verificarDesconto() {
    const idade = document.getElementById("idade").value;
    const estudante = document.getElementById("estudante").value;
    const mensagem = document.getElementById("msgDesconto");

    if (idade >= 60 || estudante === "sim") {
        mensagem.innerText = "Você irá ganhar desconto!";
        mensagem.style.color = "green";
    } else {
        mensagem.innerText = "Sem desconto disponível.";
        mensagem.style.color = "red";
    }
}

function validarSenha() {
    const senha = document.getElementById("senha").value;
    const confirmar = document.getElementById("senha2").value;
    const msg = document.getElementById("msgSenha");

    if (senha.length < 8) {
        msg.innerText = "A senha deve ter no mínimo 8 caracteres.";
        msg.style.color = "red";
        return;
    }

    if (senha !== confirmar) {
        msg.innerText = "As senhas não coincidem.";
        msg.style.color = "orange";
    } else {
        msg.innerText = "Senha válida!";
        msg.style.color = "green";
    }
}
function validarDesafio3() {
    const nome = document.getElementById("nome3").value;
    const idade = document.getElementById("idade3").value;
    const msg = document.getElementById("msgDesafio3");

    if (nome === "" || idade === "") {
        msg.innerText = "Preencha nome e idade!";
        msg.style.color = "red";
    } else {
        msg.innerText = "Dados enviados com sucesso!";
        msg.style.color = "green";
    }
}