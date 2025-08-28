
const matriculaModel = require('./matricula.model');
const alunoModel = require('./aluno.model');
const cursoModel = require('./curso.model');

function isIdValido(id) {
  
  return Number.isInteger(id) && id > 0;
}

function matricularAluno(alunoId, cursoId) {
  
  if (!isIdValido(alunoId)) {
    return 'Erro: ID do aluno é obrigatório!';
  }

  if (!isIdValido(cursoId)) {
    return 'Erro: ID do curso é obrigatório!';
  }

  const aluno = alunoModel.listarTodosAlunos().find((a) => a.id === alunoId);
  if (!aluno) {
    return 'Erro: Aluno não encontrado!';
  }

  const curso = cursoModel.listarTodosCursos().find((c) => c.id === cursoId);
  if (!curso) {
    return 'Erro: Curso não encontrado!';
  }

  const matriculaExistente =
    matriculaModel.buscarMatriculaAtivaPorAlunoECurso(alunoId, cursoId);
  if (matriculaExistente) {
    return 'Erro: Aluno já está matriculado neste curso!';
  }

  return matriculaModel.criarMatricula(alunoId, cursoId);
}

function listarMatriculas() {
  return matriculaModel.listarTodasMatriculas();
}


function listarTodasMatriculas() {
  return matriculaModel.listarTodasMatriculas();
}

function listarMatriculasDoAluno(alunoId) {
  if (!isIdValido(alunoId)) {
    return 'Erro: ID do aluno é obrigatório!';
  }
  return matriculaModel.buscarMatriculasPorAluno(alunoId);
}

function listarMatriculasDoCurso(cursoId) {
  if (!isIdValido(cursoId)) {
    return 'Erro: ID do curso é obrigatório!';
  }
  return matriculaModel.buscarMatriculasPorCurso(cursoId);
}

function cancelarMatricula(matriculaId) {
  if (!isIdValido(matriculaId)) {
    return 'Erro: ID da matrícula é obrigatório!';
  }

  const matriculaAtualizada =
    matriculaModel.atualizarStatusMatricula(matriculaId, 'CANCELADA');
  if (!matriculaAtualizada) {
    return 'Erro: Matrícula não encontrada!';
  }

  return matriculaAtualizada;
}

function concluirMatricula(matriculaId) {
  if (!isIdValido(matriculaId)) {
    return 'Erro: ID da matrícula é obrigatório!';
  }

  const matriculaAtualizada =
    matriculaModel.atualizarStatusMatricula(matriculaId, 'CONCLUIDA');
  if (!matriculaAtualizada) {
    return 'Erro: Matrícula não encontrada!';
  }

  return matriculaAtualizada;
}

function buscarMatriculaPorId(matriculaId) {
  if (!isIdValido(matriculaId)) {
    return null;
  }
  return matriculaModel.buscarMatriculaPorId(matriculaId);
}

module.exports = {
  matricularAluno,
  listarMatriculas,
  listarTodasMatriculas, 
  listarMatriculasDoAluno,
  listarMatriculasDoCurso,
  cancelarMatricula,
  concluirMatricula,
  buscarMatriculaPorId,
};
