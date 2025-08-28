
const alunoModel = require('./aluno.model');

function criarAluno(nome, email, cpf, dataNascimento, telefone) {
 
  if (!nome || nome.trim() === '') {
    return 'Erro: Nome é obrigatório!';
  }

 
  if (!email || email.trim() === '') {
    return 'Erro: Email é obrigatório!';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return 'Erro: Email deve ter um formato válido!';
  }

 
  if (!cpf || cpf.trim() === '') {
    return 'Erro: CPF é obrigatório!';
  }
  const cpfNumerico = cpf.replace(/\D/g, '');
  if (cpfNumerico.length !== 11) {
    return 'Erro: CPF deve ter 11 dígitos!';
  }

  
  if (!dataNascimento || dataNascimento.trim() === '') {
    return 'Erro: Data de nascimento é obrigatória!';
  }


  if (alunoModel.buscarAlunoPorEmail(email)) {
    return 'Erro: Já existe um aluno cadastrado com este email!';
  }
  if (alunoModel.buscarAlunoPorCpf(cpf)) {
    return 'Erro: Já existe um aluno cadastrado com este CPF!';
  }

  
  return alunoModel.criarAluno(
    nome,
    email,
    cpf,
    dataNascimento,
    telefone
  );
}

function listarAlunos() {
  return alunoModel.listarTodosAlunos();
}

function buscarAlunoPorNome(nome) {
  if (!nome || nome.trim() === '') {
    return 'Erro: Nome é obrigatório para busca';
  }
  return alunoModel.buscarAlunoPorNome(nome);
}

function buscarAlunoPorEmail(email) {
  if (!email || email.trim() === '') {
    return 'Erro: Email é obrigatório para busca';
  }
  return alunoModel.buscarAlunoPorEmail(email);
}

module.exports = {
  criarAluno,
  listarAlunos,
  buscarAlunoPorNome,
  buscarAlunoPorEmail,
};
