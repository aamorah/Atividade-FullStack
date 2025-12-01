// Buscar o elemento do formulário da página para que possamos ter acesso aos dados
const formulario = document.getElementById("formulario-contato")

// Adiciona um "ouvinte" do evento para o "submit" do formulário
formulario.addEventListener; {
    "submit", (evento) => {
        // Impede o comportamento padrão do formulário que seria recarregar a página
        evento.preventDefault();

        // Extrai os valores dos campos de entrada do formulário
        const nome = evento.target.nome.value;
        const email = evento.target.email.value;
        const mensagem = evento.target.mensagem.value;

        // Cria um objeto JavaScript com os dados do formulário
        const dados = {
            nome: nome,
            email: email,
            mensagem: mensagem
        }

        // Converter o objeto JaaScript em um JSON
        const dadosJSON = JSON.stringify(dados);

        // Faz a requisição para o endpoint da API
        fetch('https://exemplo.com/api/contato', {
            method: "POST",   // Especifica o método HTTP como POST
            headers: {
                "Content-Type": "application/json"   //Define o cabeçalho Content-Type como application/json
            },
            body: dadosJSON   //Envia a string JSON no corpo da requisição
        })
            // Converte a resposta do servidor para JSON
            .then(response => response.JSON())
            // processa os dados recebidos pelo servidor
            .then(data => {
                // Exibe um alerta de mensagem recebida pelo servidor
                alert(data.message);
                // Limpa os campos do formulário
                evento.target.reset()
            })
            // Captura e trata erros durante a requisição
            .catch(error => {
                // Exibe o erro no console do navegador
                console.error("Erro ao enviar dados", error);
            });
    }
}