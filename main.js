// --- 1. CONTAGEM REGRESSIVA PARA O DIA 25/06 às 19:00 ---
function iniciarContador() {
    // Define a data alvo do Arraiá (Ano Atual, Mês 5 (Junho é 5 pois começa em 0 no JS), Dia 25, 19:00:00)
    const anoAtual = new Date().getFullYear();
    const dataFesta = new Date(anoAtual, 5, 25, 19, 0, 0).getTime();

    // Atualiza o contador a cada 1 segundo
    const intervalo = setInterval(function() {
        const agora = new Date().getTime();
        const diferenca = dataFesta - agora;

        // Cálculos matemáticos de dias, horas, minutos e segundos
        const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
        const horas = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
        const segundos = Math.floor((diferenca % (1000 * 60)) / 1000);

        const elementoContador = document.getElementById("contador");

        // Se a data já passou
        if (diferenca < 0) {
            clearInterval(intervalo);
            elementoContador.innerHTML = "🔥 É HOJE! O Arraiá já começou! 🔥";
            return;
        }

        // Exibe o resultado no HTML
        elementoContador.innerHTML = `${dias}d ${horas}h ${minutos}m ${segundos}s`;
    }, 1000);
}

// --- 2. SISTEMA DE CONFETES JUNINOS ---
function soltarConfetes() {
    const container = document.getElementById('container-confetes');
    const cores = ['#ff3d00', '#ffea00', '#00e676', '#00b0ff', '#e040fb'];

    // Cria 100 pedacinhos de confetes em posições aleatórias
    for (let i = 0; i < 100; i++) {
        const confete = document.createElement('div');
        confete.classList.add('confete');
        
        // Estilos aleatórios para espalhar pela tela
        confete.style.left = Math.random() * 100 + 'vw';
        confete.style.backgroundColor = cores[Math.floor(Math.random() * cores.length)];
        confete.style.transform = `scale(${Math.random() * 1.2})`;
        confete.style.animationDelay = Math.random() * 0.5 + 's';
        confete.style.animationDuration = (Math.random() * 2 + 2) + 's'; // de 2 a 4 segundos caindo

        container.appendChild(confete);

        // Limpa o confete do HTML depois que a animação acabar para não travar o site
        setTimeout(() => {
            confete.remove();
        }, 4000);
    }
}

// --- 3. EVENTO DE CONFIRMAÇÃO DE PRESENÇA (RSVP) ---
const formulario = document.getElementById('form-rsvp');
formulario.addEventListener('submit', function(evento) {
    evento.preventDefault(); // Impede a página de recarregar
    
    const nomeConvidado = document.getElementById('nome').value;
    
    // Alerta bonitinho de sucesso
    alert(`Eita coisa boa, ${nomeConvidado}! Sua presença foi confirmada com sucesso! Separa o traje caipira! 🎉`);
    
    // Dispara o efeito visual
    soltarConfetes();
    
    // Limpa os campos digitados
    formulario.reset();
});

// Inicializa as funções ao carregar a página completamente
window.onload = function() {
    iniciarContador();
};