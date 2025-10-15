    const dataInicial = new Date("2023-9-29 11:10:00");
    const meuNascimento = new Date("2005-6-09 16:05:00");
    const contador = document.getElementById("days-div");
    const nascimento = document.getElementById("nascimento");
    const pagina = document.getElementById("login-page");
    const textoErro = document.getElementById("span");
    const nome = document.getElementById("name");
    const senha = document.getElementById("password");
    const botao = document.getElementById("btn");
    const nomeValido = "mayra";
    const senhaValida = "29102023";

   const check = () => {
  
    const nomeInput = nome.value.toLowerCase();
    const senhaInput = senha.value;

    if(nomeInput == nomeValido && senhaInput == senhaValida) {
      
      $(document).ready(function () {
      $(botao).addClass("animate__animated animate__bounceIn");
      $(pagina).addClass("animate__animated animate__bounceOut");
      $(pagina).removeClass("animate__animated animate__shakeX");

      textoErro.innerText = "";

      setTimeout(() => {
       window.location.href = "days.html";
      }, 650);
      });
    }
    else {
      $(document).ready(function () {
      $(botao).removeClass("animate__animated animate__bounceIn");
      $(pagina).removeClass("animate__animated animate__bounceOut");
      $(pagina).addClass("animate__animated animate__shakeX");
      $(botao).addClass("animate__animated animate__shakeX");
       
      textoErro.innerText = "Usuário ou senha incorretos";

      });
    }
   }



    function atualizarContador() {
      const agora = new Date();
      const diferenca = agora - dataInicial;

      const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
      const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);
      const minutos = Math.floor((diferenca / (1000 * 60)) % 60);
      const segundos = Math.floor((diferenca / 1000) % 60);

      contador.innerHTML = `${dias} dias, ${horas} horas, ${minutos} minutos e ${segundos} segundos`;
    }

    atualizarContador();
    setInterval(atualizarContador, 1000);

   function atualizarContadorNascimento() {
      const agora = new Date();
      const diferenca = agora - meuNascimento;

      const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
      const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);
      const minutos = Math.floor((diferenca / (1000 * 60)) % 60);
      const segundos = Math.floor((diferenca / 1000) % 60);

      nascimento.innerHTML = `${dias} dias, ${horas} horas, ${minutos} minutos e ${segundos} segundos`;
    }

    atualizarContadorNascimento();
    setInterval(atualizarContadorNascimento, 1000);
   