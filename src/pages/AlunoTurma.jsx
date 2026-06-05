import "./Aluno.css";

export default function AlunoTurma() {
  return (
    <div className="dashboard">

      <main className="content">

        <h1>Minha <span>Turma</span></h1>

        <section className="attendance">

          <div className="attendance-title">Informações da turma</div>

          <table>
            <thead>
              <tr>
                <th>Turma</th>
                <th>Curso</th>
                <th>Formador</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>10ª A</td>
                <td>Informática</td>
                <td>Lúcio</td>
              </tr>
            </tbody>
          </table>

        </section>

      </main>
    </div>
  );
}