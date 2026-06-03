import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [produtos, setProdutos] = useState([]);
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [idEditando, setIdEditando] = useState(null);

  const API_URL = "http://localhost:8080/produtos";

  function carregarProdutos() {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setProdutos(data))
      .catch(() => setProdutos([]));
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  function salvarProduto(e) {
    e.preventDefault();

    const produto = {
      nome: nome,
      preco: Number(preco)
    };

    const metodo = idEditando === null ? "POST" : "PUT";
    const url = idEditando === null ? API_URL : `${API_URL}/${idEditando}`;

    fetch(url, {
      method: metodo,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(produto)
    }).then(() => {
      limparCampos();
      carregarProdutos();
    });
  }

  function editar(produto) {
    setIdEditando(produto.id);
    setNome(produto.nome);
    setPreco(produto.preco);
  }

  function excluir(id) {
    fetch(`${API_URL}/${id}`, { method: "DELETE" })
      .then(() => carregarProdutos());
  }

  function limparCampos() {
    setNome("");
    setPreco("");
    setIdEditando(null);
  }

  return (
    <div className="pagina">
      <aside className="menu-lateral">
        <h2>TP1</h2>
        <p>Sistema de Produtos</p>
        <span>React + Spring Boot</span>
      </aside>

      <main className="conteudo">
        <section className="topo">
          <p>Cadastro simples consumindo uma API REST.</p>
        </section>

        <section className="card-formulario">
          <h3>{idEditando === null ? "Novo produto" : "Editando produto"}</h3>

          <form onSubmit={salvarProduto}>
            <label>Nome</label>
            <input type="text" value={nome} onChange={e => setNome(e.target.value)} placeholder="Ex: Teclado"/>

            <label>Preço</label>
            <input type="number" value={preco} onChange={e => setPreco(e.target.value)} placeholder="Ex: 99.90"/>

            <div className="botoes">
              <button type="submit">
                {idEditando === null ? "Salvar produto" : "Atualizar"}
              </button>

              {idEditando !== null && (<button type="button" onClick={limparCampos} className="cancelar">Cancelar</button>)}
            </div>
          </form>
        </section>

        <section className="lista">
          <h3>Produtos cadastrados</h3>

          {produtos.length === 0 ? (<p className="vazio">Nenhum produto cadastrado ainda.</p>) : (
            <div className="grade-produtos">
              {produtos.map(produto => (
                <div className="produto-card" key={produto.id}>
                  <span className="produto-id">#{produto.id}</span>
                  <h4>{produto.nome}</h4>
                  <p>R$ {produto.preco}</p>

                  <div className="acoes">
                    <button onClick={() => editar(produto)}>Editar</button>
                    <button onClick={() => excluir(produto.id)} className="excluir">
                      Excluir
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;