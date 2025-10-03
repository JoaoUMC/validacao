document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o envio do formulário

    // Usuário e senha esperados
    const expectedUsername = "Gustavo";
    const expectedPassword = "Fernandes123";

    // Valores inseridos
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Elemento para exibir erro
    const errorMessage = document.getElementById('error-message');

    // Verificação
    if (username === expectedUsername && password === expectedPassword) {
        // Redireciona para outra página (pode ser qualquer página, aqui usamos sucesso.html como exemplo)
        window.location.href = "sucesso.html";
    } else {
        errorMessage.textContent = "Usuário ou senha incorretos!";
    }
});
