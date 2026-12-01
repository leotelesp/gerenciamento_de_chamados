import { useEffect, useState } from 'react';
import { listar, type Chamado } from '../../api';
export default function Tabela({ rota, titulo }: { rota: string; titulo: string }) {
  const [chamados, setChamados] = useState<Chamado[]>([]);
  const [erro, setErro] = useState('');
  useEffect(() => { listar(rota).then(setChamados).catch(e => setErro(e.message)); }, [rota]);
  return <section><h2>{titulo}</h2>{erro && <p role="alert">{erro}</p>}
    <table><thead><tr><th>ID</th><th>Descrição</th><th>Data de criação</th><th>Status</th></tr></thead>
    <tbody>{chamados.map(c => <tr key={c.id}><td>{c.id}</td><td>{c.descricao}</td><td>{new Date(c.criadoEm).toLocaleString('pt-BR')}</td><td>{c.status}</td></tr>)}</tbody></table>
  </section>;
}
