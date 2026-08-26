// Função para simular a compra online
function comprarProduto(nomeProduto) {
    alert(`Obrigado pelo interesse! O produto "${nomeProduto}" foi adicionado ao seu carrinho virtual de simulação.`);
}

// Função para processar o formulário de doação
function enviarDoacao(event) {
    event.preventDefault(); // Impede a página de recarregar
    
    // Pega os valores inseridos pelo usuário
    const nome = document.getElementById('nome').value;
    const endereco = document.getElementById('endereco').value;
    const qtd = document.getElementById('quantidade').value;

    // Exibe mensagem de confirmação de agendamento
    alert(`Sucesso, ${nome}!\nAgendamos a retirada de ${qtd} de óleo no endereço:\n${endereco}.\nNossa equipe entrará em contato em breve!`);
    
    // Limpa o formulário
    document.getElementById('formDoacao').reset();
}
