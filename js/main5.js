document.getElementById("form-cadastro").addEventListener("submit", function (event) {
    event.preventDefault();

    var nome = document.getElementById("nome").value.trim();
    var email = document.getElementById("email").value.trim();
    var senha = document.getElementById("senha").value.trim();
    var confirmsenha = document.getElementById("confirm-senha").value.trim();

    var userEmail =localStorage.getItem('userEmail');
    var userNome =localStorage.getItem('userNome');

    if (nome === "" || email === "" || senha === "" || confirmsenha === "") {
        alert("Por favor, preencha todos os campos!");
    } else if (senha !== confirmsenha) {
        alert("ERRO! Senhas diferentes.");
    } 
    else if(email===userEmail || nome===userNome){
        alert("usuário já cadastrado!");
        window.location.href="hindex5.html"
    }
    else {
        confirm("Deseja guardar a sua senha?");
        alert("Cadastro feito com sucesso!");

        localStorage.setItem('userNome', nome);
        localStorage.setItem('userSenha', senha);
        localStorage.setItem('userEmail', email);

        window.location.href = "hindex2.html";
    }

});