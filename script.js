function validarSenha() {
    let senha1 = document.getElementById("senha1").value;
    let senha2 = document.getElementById("senha2").value;
    let mensagem = document.getElementById("mensagem1");

    if (senha1.length < 8) {
        mensagem.textContent = "A senha deve ter pelo menos 8 caracteres.";
        mensagem.style.color = "red";
    } else if (senha1 !== senha2) {
        mensagem.textContent = "Senha errada.";
        mensagem.style.color = "red";
    } else {
        mensagem.textContent = "Senha válida!";
        mensagem.style.color = "green";
    }
}


// DESAFIO 2
function verificarDesconto() {

    const idade = parseInt(document.getElementById("idadeDesconto").value);
    const estudante = document.getElementById("estudante").checked;
    const mensagem = document.getElementById("mensagem2");

    if (idade > 60 || estudante) {
        mensagem.innerText = "Você ganhou desconto especial!";
        mensagem.style.color = "green";
    } else {
        mensagem.innerText = "Sem desconto.";
        mensagem.style.color = "orange";
    }
}


//  DESAFIO 3
function verificarUsuario() {

    const nome = document.getElementById("nome").value;
    const idade = parseInt(document.getElementById("idadeUsuario").value);
    const mensagem = document.getElementById("mensagem3");

    if (nome === "" || idade < 0) {
        mensagem.innerText = "Erro! Nome vazio ou idade negativa.";
        mensagem.style.color = "red";
    } else {
        mensagem.innerText = "Usuário válido!";
        mensagem.style.color = "green";
    }
}