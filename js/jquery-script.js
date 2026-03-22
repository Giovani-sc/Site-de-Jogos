//efeito de esconder formulário de cadastro

$(document).read(function(){

    $("#botão-cadastrar").click(function(){

        $("#form-cadastrar").slideToggle("slow");
        $("#section-login").slideToggle("slow");
        $("#botão-cadastrar").slideToggle("slow");
    });
});