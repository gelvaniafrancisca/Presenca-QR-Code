import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import Dashboard from "./pages/Dashboard";
import NotasAlunos from "./pages/NotasAlunos";
import Horarios from "./pages/Horarios";
import Cursos from "./pages/Cursos";
import Turmas from "./pages/Turmas";
import Analises from "./pages/Analises";
import AlunoDashboard from "./pages/AlunoDashboard";
import MinhasNotas from "./pages/MinhasNotas";
import AlunoTurma from "./pages/AlunoTurma";
import AlunoHorario from "./pages/AlunoHorario";
import DashboardAdmin from "./pages/DashboardAdmin";
import AlunosAdmin from "./pages/AlunosAdmin";
import FormadoresAdmin from "./pages/FormadoresAdmin";
import TurmasAdmin from "./pages/TurmasAdmin";
import CursosAdmin from "./pages/CursosAdmin";
import RelatoriosAdmin from "./pages/RelatoriosAdmin";
import ConfiguracoesAdmin from "./pages/ConfiguracoesAdmin";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rotas Públicas */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />

        {/* Rotas do Formador */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/notasalunos" element={<NotasAlunos />} />
        <Route path="/horarios" element={<Horarios />} />
        <Route path="/cursos" element={<Cursos />} />
        <Route path="/turmas" element={<Turmas />} />
        <Route path="/analises" element={<Analises />} />

        {/* Rotas do Aluno */}
        <Route path="/alunodashboard" element={<AlunoDashboard />} />
        <Route path="/minhasnotas" element={<MinhasNotas />} />
        <Route path="/alunoturma" element={<AlunoTurma />} />
        <Route path="/alunohorario" element={<AlunoHorario />} />

        {/* Rotas do Administrador */}
        <Route path="/dashboardadmin" element={<DashboardAdmin />} />
        <Route path="/alunosadmin" element={<AlunosAdmin />} />
        <Route path="/formadoresadmin" element={<FormadoresAdmin />} />
        <Route path="/turmasadmin" element={<TurmasAdmin />} />
        <Route path="/cursosadmin" element={<CursosAdmin />} />
        <Route path="/relatoriosadmin" element={<RelatoriosAdmin />} />
        <Route path="/configuracoesadmin" element={<ConfiguracoesAdmin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;