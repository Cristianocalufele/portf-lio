document.getElementById("form-login").addEventListener("submit", function (event) {
    event.preventDefault();

    
    var userNome = localStorage.getItem('userNome');
    var userSenha = localStorage.getItem('usersenha');
    
    var nome = document.getElementById("nome").value.trim();
    var senha = document.getElementById("senha").value.trim();

    if (nome !== userNome && senha !== userSenha){
        alert("Usuario não cadastrado!");
        window.location.href = "hindex2.html";
    } else {
        confirm("Deseja guardar a senha?");
        alert("Seja Bem-Vindo(a) " + nome);

        var idUser = "";
        for (var i = 0; i < 4; i++) {
            idUser += Math.floor(Math.random() * 10);
        }
        localStorage.setItem('idUser', idUser);
        localStorage.setItem('nomeUser', nome);
        localStorage.setItem('senhaUser', senha);

        window.location.href = "hindex6.html";
    }
    document.getElementById('nome').value = "";
    document.getElementById('senha').value = "";
});

