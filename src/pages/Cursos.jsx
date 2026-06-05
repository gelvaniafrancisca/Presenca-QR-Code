import "./NotasAlunos.css";
import { NavLink } from "react-router-dom";
import { BookOpen, GraduationCap, Layers } from "lucide-react";

export default function Cursos() {
  const cursos = [
    { id: 1, nome: "Informática", nivel: "Técnico Médio", alunos: 32 },
    { id: 2, nome: "Engenharia de Software", nivel: "Avançado", alunos: 25 },
    { id: 3, nome: "Redes de Computadores", nivel: "Intermédio", alunos: 18 },
  ];

  const totalAlunos = cursos.reduce((acc, c) => acc + c.alunos, 0);

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="logo-circle"></div>
        <h2>Mundo da Tecnologia</h2>

        <nav className="menu">
          <NavLink to="/dashboard">
            <BookOpen size={26} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/notas">
            <Layers size={26} />
            <span>Notas dos alunos</span>
          </NavLink>

          <NavLink to="/cursos" className="active">
            <GraduationCap size={26} />
            <span>Cursos</span>
          </NavLink>
        </nav>
      </aside>

      {/* CONTEÚDO */}
      <main className="content">

        <h1>
          Cursos <span>Disponíveis</span>
        </h1>

        {/* CARDS */}
        <section className="cards">

          <div className="card">
            <div className="card-icon">
              <GraduationCap size={30} />
            </div>
            <div>
              <h2>{cursos.length}</h2>
              <p>Total de cursos</p>
            </div>
          </div>

          <div className="card">
            <div className="card-icon">
              <Layers size={30} />
            </div>
            <div>
              <h2>{totalAlunos}</h2>
              <p>Total de alunos</p>
            </div>
          </div>

        </section>

        {/* TABELA */}
        <section className="attendance">

          <div className="attendance-title">
            Lista de Cursos
          </div>

          <table>
            <thead>
              <tr>
                <th>Curso</th>
                <th>Nível</th>
                <th>Alunos</th>
              </tr>
            </thead>

            <tbody>
              {cursos.map((curso) => (
                <tr key={curso.id}>
                  <td>{curso.nome}</td>
                  <td>{curso.nivel}</td>
                  <td>{curso.alunos}</td>
                </tr>
              ))}
            </tbody>
          </table>

        </section>

      </main>
    </div>
  );
}