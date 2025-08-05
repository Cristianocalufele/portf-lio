//  ===========gratis====================
 var gratis = document.getElementById('gratuito'); 

function entrar(){
gratis.innerHTML='0kz/mes';
gratis.style.transform='scale(1.05)';
gratis.style.transition='0.3s';
}
function sair(){
    gratis.innerHTML='GRATIS';
    gratis.style.transform='scale(1.05)';
gratis.style.transition='0.3s';
}
document.getElementById('gratuito').addEventListener('dblclick', function(dblclick){
    confirm('Deseja subscrever o plano?');

})
// ==========plus=============

 var plus = document.getElementById('plus');
function entrar2(){
plus.innerHTML='3500kz/mes';
}
function sair2(){
    plus.innerHTML='+PLUS';
}

document.getElementById('plus').addEventListener('dblclick', function(dblclick){
    confirm('Deseja subscrever o plano?');
})
// ===========premium============
 var premium = document.getElementById('premium');
function entrar3(){
premium.innerHTML='7000kz/mes';
}
function sair3(){
    premium.innerHTML='PREMIUM';
}

document.getElementById('premium').addEventListener('dblclick', function(dblclick){
    confirm('Deseja subscrever o plano?');
})
// =============formulário=============
document.getElementById('form').addEventListener('submit', function(event){
    event.preventDefault();

    
    var userNome = localStorage.getItem('userNome');
    var userEmail = localStorage.getItem('userEmail');

    var nome= document.getElementById('nome').value.trim();
    var email= document.getElementById('email').value.trim();
    var comentario= document.getElementById('comentario').value.trim();

    if(nome==="" || email==="" || comentario===""){
        alert("preencha todos os campos");
    }else if(nome !== userNome || email !== userEmail){
        alert('Fazer login ou cadastrar-se para comentar!');
        window.location.href="hindex2.html"
    } 
    else{
        alert("Obrigado pelo seu contacto, espero que tenha se divertido ESPERO que volte sempre!");
    }

 var comentarioUser = document.getElementById('comentarioUser')
 var nomeUser = document.getElementById('nomeUser')
 var emailUser = document.getElementById('emailUser')

 nomeUser.innerText = nome;
 emailUser.innerText = email;
 comentarioUser.innerText = comentario;

  document.getElementById('nome').value="";
         document.getElementById('email').value="";
         document.getElementById('comentario').value="";

});
var derb