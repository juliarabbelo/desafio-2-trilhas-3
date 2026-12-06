// Elementos do formulário
const form = document.getElementById("form-inscricao");
const campoNascimento = document.getElementById("nascimento");
const campoCpf = document.getElementById("cpf");
const campoEmail = document.getElementById("email");
const campoTelefone = document.getElementById("telefone");

// Funções para mostrar e limpar erro
function mostrarErro(input, idErro, mensagem) {
  input.classList.add("input-erro");
  document.getElementById(idErro).textContent = mensagem;
}

function limparErro(input, idErro) {
  input.classList.remove("input-erro");
  document.getElementById(idErro).textContent = "";
}

// 1. Validação do Telefone (DDD + número: 10 ou 11 dígitos, sem letras)
function validarTelefone() {
  const valor = campoTelefone.value.trim();

  if (/[a-zA-Z]/.test(valor)) {
    mostrarErro(campoTelefone, "erro-telefone", "Insira um número de telefone válido");
    return false;
  }

  const apenasNumeros = valor.replace(/[\s()-]/g, "");

  if (!/^\d{10,11}$/.test(apenasNumeros)) {
    mostrarErro(campoTelefone, "erro-telefone", "Insira um número de telefone válido");
    return false;
  }

  limparErro(campoTelefone, "erro-telefone");
  return true;
}

// 2. Validação do E-mail (@ e domínio)
function validarEmail() {
  const valor = campoEmail.value.trim();
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!regexEmail.test(valor)) {
    mostrarErro(campoEmail, "erro-email", "Insira um e-mail válido");
    return false;
  }

  limparErro(campoEmail, "erro-email");
  return true;
}

// 3. Validação do CPF (11 dígitos + cálculo dos dígitos verificadores)
function validarCpf() {
  const valor = campoCpf.value.trim();
  const cpf = valor.replace(/[.-]/g, "");

  if (!/^\d{11}$/.test(cpf) || /^(\d)\1{10}$/.test(cpf)) {
    mostrarErro(campoCpf, "erro-cpf", "Insira um CPF válido");
    return false;
  }

  // Primeiro dígito verificador
  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += Number(cpf[i]) * (10 - i);
  }
  let primeiroDigito = (soma * 10) % 11;
  if (primeiroDigito === 10) primeiroDigito = 0;

  if (primeiroDigito !== Number(cpf[9])) {
    mostrarErro(campoCpf, "erro-cpf", "Insira um CPF válido");
    return false;
  }

  // Segundo dígito verificador
  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += Number(cpf[i]) * (11 - i);
  }
  let segundoDigito = (soma * 10) % 11;
  if (segundoDigito === 10) segundoDigito = 0;

  if (segundoDigito !== Number(cpf[10])) {
    mostrarErro(campoCpf, "erro-cpf", "Insira um CPF válido");
    return false;
  }

  limparErro(campoCpf, "erro-cpf");
  return true;
}

// 4. Validação da Data de nascimento (data existente e não futura)
function validarNascimento() {
  const valor = campoNascimento.value.trim();
  const partes = valor.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

  if (!partes) {
    mostrarErro(campoNascimento, "erro-nascimento", "Insira uma data de nascimento válida (DD/MM/AAAA)");
    return false;
  }

  const dia = Number(partes[1]);
  const mes = Number(partes[2]);
  const ano = Number(partes[3]);

  const dataDigitada = new Date(ano, mes - 1, dia);
  const dataExiste =
    dataDigitada.getFullYear() === ano &&
    dataDigitada.getMonth() === mes - 1 &&
    dataDigitada.getDate() === dia;

  if (!dataExiste || ano < 1900) {
    mostrarErro(campoNascimento, "erro-nascimento", "Insira uma data de nascimento válida");
    return false;
  }

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  if (dataDigitada > hoje) {
    mostrarErro(campoNascimento, "erro-nascimento", "A data de nascimento não pode ser no futuro");
    return false;
  }

  limparErro(campoNascimento, "erro-nascimento");
  return true;
}

// Valida ao sair de cada campo
campoTelefone.addEventListener("blur", validarTelefone);
campoEmail.addEventListener("blur", validarEmail);
campoCpf.addEventListener("blur", validarCpf);
campoNascimento.addEventListener("blur", validarNascimento);

// Valida todos os campos ao clicar em "Fazer inscrição"
form.addEventListener("submit", function (evento) {
  evento.preventDefault();
  validarNascimento();
  validarCpf();
  validarEmail();
  validarTelefone();
});
