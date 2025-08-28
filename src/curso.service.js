// src/curso.service.js
const cursoModel = require('./curso.model');

function criarCurso(nome, descricao, cargaHoraria, categoria, preco) {
  // Validar nome
  if (!nome || String(nome).trim() === '') {
    return 'Erro: Nome do curso é obrigatório!';
  }

  // Validar descrição
  if (!descricao || String(descricao).trim() === '') {
    return 'Erro: Descrição do curso é obrigatória!';
  }

  // Validar carga horária > 0 (número)
  const ch = Number(cargaHoraria);
  if (!Number.isFinite(ch) || ch <= 0) {
    return 'Erro: Carga horária deve ser um número positivo!';
  }

  // Validar preço >= 0 (número)
  const valor = Number(preco);
  if (!Number.isFinite(valor) || valor < 0) {
    return 'Erro: Preço deve ser um número maior ou igual a zero!';
  }

  // Criação
  return cursoModel.criarCurso(String(nome).trim(), String(descricao).trim(), ch, categoria, valor);
}

function listarCursos() {
  return cursoModel.listarTodosCursos();
}

function buscarCursoPorNome(nome) {
  if (!nome || String(nome).trim() === '') {
    return 'Erro: Nome é obrigatório para busca';
  }
  return cursoModel.buscarCursoPorNome(nome);
}

function buscarCursoPorCategoria(categoria) {
  if (!categoria || String(categoria).trim() === '') {
    return 'Erro: Categoria é obrigatória para busca';
  }
  return cursoModel.buscarCursoPorCategoria(categoria);
}

function buscarCursoPorCargaHoraria(cargaHoraria) {
  const ch = Number(cargaHoraria);
  if (!Number.isFinite(ch) || ch <= 0) {
    return 'Erro: Carga horária deve ser um número positivo para busca';
  }
  return cursoModel.buscarCursoPorCargaHoraria(ch);
}

module.exports = {
  criarCurso,
  listarCursos,
  buscarCursoPorNome,
  buscarCursoPorCategoria,
  buscarCursoPorCargaHoraria,
};
