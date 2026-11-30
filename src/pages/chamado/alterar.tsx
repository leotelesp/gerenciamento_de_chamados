import { useEffect, useState } from 'react';
import { alterar, listar, type Chamado } from '../../api';

export default function Alterar() {
  const [chamados, setChamados] = useState<Chamado[]>([]);
  const [erro, setErro] = useState('');
  async function carregar() { setChamados(await listar('naoresolvidos')); }
  useEffect(() => { carregar().catch(e => setErro(e.message)); }, []);
  async function avancar(id: number) {
    try { await alterar(id); await carregar(); } catch (e) { setErro((e as Error).message); }
  }
  return <section><h2>Alterar status</h2>{erro && <p>{erro}</p>}
    <table><thead><tr><th>ID</th><th>Descrição</th><th>Status</th><th>Ação</th></tr></thead>
    <tbody>{chamados.map(c => <tr key={c.id}><td>{c.id}</td><td>{c.descricao}</td><td>{c.status}</td><td><button onClick={() => avancar(c.id)}>{c.status === 'Aberto' ? 'Iniciar atendimento' : 'Resolver'}</button></td></tr>)}</tbody></table>
  </section>;
}
