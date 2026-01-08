const funcionarios = [
    { id: 1, nome: "Ana", ativo: true, salario: 3000, cargo: "desenvolvedora"},
    { id: 2, nome: "carlos", ativo: false, salario: 1500, cargo: "estagiario"},
    { id: 3, nome: "edson", ativo: true, salario: 1755, cargo: "social media"}
];

const resultado = document.getElementById("resultado");


function listarFuncionarios() {
    resultado.innerHTML = "";

    funcionarios.forEach(f => {
        resultado.innerHTML += `<P>${f.nome} - ${f.cargo}</p>`;
    });
}

function mostrarMetricas() {
  const totalSalarios = funcionarios.reduce(
    (total, f) => total + f.salario,
    0
  );

  const existeInativo = funcionarios.some(f => !f.ativo);
  const todosGanhamBem = funcionarios.every(f => f.salario >= 2000);

  resultado.innerHTML = `
    <p>Total de salários: R$ ${totalSalarios}</p>
    <p>Existe funcionário inativo? ${existeInativo}</p>
    <p>Todos ganham acima de 2000? ${todosGanhamBem}</p>
  `;
}

function mostrarAtivos() {
    resultado.innerHTML = "";
    funcionarios.filter(f => f.ativo).forEach(f => {
        resultado.innerHTML += `<p>${f.nome} - ${f.cargo}</p>`;
    });
}

const funcionarioEncontrado = funcionarios.find(f => f.id === 1);
console.log(funcionarioEncontrado);
