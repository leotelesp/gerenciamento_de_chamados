import Listar from './pages/chamado/listar';
import Cadastrar from './pages/chamado/cadastrar';
import Alterar from './pages/chamado/alterar';
import Resolvidos from './pages/chamado/resolvidos';
import NaoResolvidos from './pages/chamado/naoresolvidos';

const paginas = [
  { rota: 'listar', nome: 'Todos', componente: Listar },
  { rota: 'cadastrar', nome: 'Cadastrar', componente: Cadastrar },
  { rota: 'alterar', nome: 'Alterar status', componente: Alterar },
  { rota: 'resolvidos', nome: 'Resolvidos', componente: Resolvidos },
  { rota: 'naoresolvidos', nome: 'Não resolvidos', componente: NaoResolvidos }
];

export default function App() {
  const atual = paginas.find(p => location.pathname === `/pages/chamado/${p.rota}`) ?? paginas[0];
  const Pagina = atual.componente;
  return <><header><h1>Gerenciamento de Chamados</h1><nav>{paginas.map(p => <a key={p.rota} className={p.rota === atual.rota ? 'ativo' : ''} href={`/pages/chamado/${p.rota}`}>{p.nome}</a>)}</nav></header><main><Pagina /></main></>;
}