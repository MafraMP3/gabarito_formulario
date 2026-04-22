let cadastro = false;

document.getElementById("toggle").onclick = () =>{
    cadastro = !cadastro;

    document.getElementById("titulo").innerText = cadastro ? "cadastro" : "login";  
    document.querySelector("button").innerText = cadastro ? "cadastro" : "login";

    document.getElementById("toggle").innerText = cadastro
        ? "Já tem conta? Faça login"
        : "Não tem conta? Cadastre-se"
    document.getElementById("mensagem").innerHTML= " ";
}

    document.getElementById("form").onsubmit = (e) =>{
        let email = document.getElementById("InputEmail1").value;
        let senha = document.getElementById("InputPassword1").value;
        let mensagem = document.getElementById("mensagem");

        mensagem.innerHTML = "";

        if (!email.includes("@") || !email.includes(".")){
            mensagem.innerHTML = "<div class = 'erro'> <p> Email inválido </p></div>";
            return;
        }
        if(senha.length < 4) {
            mensagem.innerHTML = "<div class = 'erro'> <p> Senha curta </p></div>"
        }

        if (cadastro) {
            localStorage.setUtem(email, senha);
            mensagem.inn = "<div class = 'sucesso'> <p> Cadastrado com sucesso </p></div>"
        }else{
             mensagem.inn = "<div class = 'erro'> <p> Falha no cadastro </p></div>"
        }

    }
