// ==========================================================
// Lazarone Pizzaria di Napoli — interações da página
// ==========================================================

// ---------- 1. Mensagem de boas-vindas conforme o horário ----------
function mostrarBoasVindas() {
    const caixa = document.getElementById("boasVindas");
    if (!caixa) return;

    const hora = new Date().getHours();
    let saudacao;
    if (hora >= 5 && hora < 12) {
        saudacao = "Buongiorno! ☀️ Bom dia! Já está pensando na pizza de hoje à noite?";
    } else if (hora >= 12 && hora < 18) {
        saudacao = "Buon pomeriggio! 🍅 Boa tarde! Que tal reservar sua mesa para hoje?";
    } else {
        saudacao = "Buonasera! 🍕 Boa noite! O forno já está aceso esperando por você.";
    }
    caixa.textContent = saudacao;
}

// ---------- 2. Status de funcionamento (aberto/fechado) ----------
// Horário: terça a domingo, das 18h às 23h30. Segunda fechado.
function atualizarStatus() {
    const status = document.getElementById("statusFuncionamento");
    if (!status) return;

    const agora = new Date();
    const diaSemana = agora.getDay(); // 0 = domingo, 1 = segunda ...
    const minutos = agora.getHours() * 60 + agora.getMinutes();
    const abre = 18 * 60;       // 18h00
    const fecha = 23 * 60 + 30; // 23h30

    const aberto = diaSemana !== 1 && minutos >= abre && minutos < fecha;

    if (aberto) {
        status.textContent = "🟢 Estamos abertos agora! Até as 23h30.";
        status.className = "aberto";
    } else if (diaSemana === 1) {
        status.textContent = "🔴 Fechado hoje (segunda-feira). Voltamos amanhã às 18h!";
        status.className = "fechado";
    } else if (minutos < abre) {
        status.textContent = "🔴 Fechado agora. Abrimos hoje às 18h!";
        status.className = "fechado";
    } else {
        status.textContent = "🔴 Fechado agora. Abrimos amanhã às 18h!";
        status.className = "fechado";
    }
}

// ---------- 3. Botão "Pedir" do cardápio ----------
function pedir(nome, preco) {
    mostrarAviso(`🍕 Pedido anotado: ${nome} (R$ ${preco}). Ligue (24) 3333-4444 para finalizar o pedido.`);
}

// Aviso que aparece na parte de baixo da tela por alguns segundos
let temporizadorAviso;
function mostrarAviso(texto) {
    let aviso = document.querySelector(".aviso");
    if (!aviso) {
        aviso = document.createElement("div");
        aviso.className = "aviso";
        aviso.setAttribute("role", "status");
        document.body.appendChild(aviso);
    }
    aviso.textContent = texto;

    // pequeno atraso para a animação funcionar mesmo no primeiro clique
    requestAnimationFrame(() => aviso.classList.add("visivel"));

    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(() => aviso.classList.remove("visivel"), 3500);
}

// ---------- 4. Galeria: troca a imagem grande ao clicar na miniatura ----------
function trocarImagem(miniatura) {
    const imagemGrande = document.getElementById("imagemGrande");
    const legenda = document.getElementById("legendaGrande");
    if (!imagemGrande) return;

    imagemGrande.classList.add("trocando");
    setTimeout(() => {
        imagemGrande.src = miniatura.src;
        imagemGrande.alt = miniatura.alt;
        if (legenda) legenda.textContent = miniatura.alt;
        imagemGrande.classList.remove("trocando");
    }, 200);

    document.querySelectorAll(".miniatura").forEach((m) => m.classList.remove("selecionada"));
    miniatura.classList.add("selecionada");
}

// ---------- 5. Validação do formulário de contato ----------
function mostrarErro(idCampo, mensagem) {
    const campo = document.getElementById(idCampo);
    const erro = document.getElementById("erro-" + idCampo);
    if (erro) erro.textContent = mensagem;
    if (campo) campo.parentElement.classList.toggle("invalido", mensagem !== "");
}

function validarFormulario(evento) {
    evento.preventDefault();
    const form = evento.target;

    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const telefone = form.telefone.value.replace(/\D/g, ""); // só os números
    const assunto = form.assunto.value;
    const mensagem = form.mensagem.value.trim();

    let valido = true;

    if (nome.length < 3) {
        mostrarErro("nome", "Digite seu nome completo.");
        valido = false;
    } else {
        mostrarErro("nome", "");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        mostrarErro("email", "Digite um e-mail válido, como nome@email.com.");
        valido = false;
    } else {
        mostrarErro("email", "");
    }

    if (telefone.length < 10 || telefone.length > 11) {
        mostrarErro("telefone", "Digite o telefone com DDD, como (24) 99999-9999.");
        valido = false;
    } else {
        mostrarErro("telefone", "");
    }

    if (assunto === "") {
        mostrarErro("assunto", "Escolha um assunto.");
        valido = false;
    } else {
        mostrarErro("assunto", "");
    }

    if (mensagem.length < 10) {
        mostrarErro("mensagem", "Escreva uma mensagem com pelo menos 10 caracteres.");
        valido = false;
    } else {
        mostrarErro("mensagem", "");
    }

    if (!valido) {
        const primeiroErro = form.querySelector(".invalido input, .invalido select, .invalido textarea");
        if (primeiroErro) primeiroErro.focus();
        return;
    }

    // Tudo certo: mostra a confirmação e limpa o formulário
    let sucesso = form.querySelector(".msg-sucesso");
    if (!sucesso) {
        sucesso = document.createElement("p");
        sucesso.className = "msg-sucesso";
        sucesso.setAttribute("role", "status");
        form.prepend(sucesso);
    }
    const primeiroNome = nome.split(" ")[0];
    sucesso.textContent = `Grazie, ${primeiroNome}! Recebemos sua mensagem e responderemos em breve.`;
    form.reset();
    sucesso.scrollIntoView({ behavior: "smooth", block: "center" });
}

// ---------- 6. Ano atual no rodapé ----------
function atualizarAno() {
    const ano = document.getElementById("ano");
    if (ano) ano.textContent = new Date().getFullYear();
}

// ---------- Inicia tudo quando a página carrega ----------
mostrarBoasVindas();
atualizarStatus();
atualizarAno();
setInterval(atualizarStatus, 60000); // confere o horário a cada minuto

const formContato = document.getElementById("formContato");
if (formContato) formContato.addEventListener("submit", validarFormulario);
