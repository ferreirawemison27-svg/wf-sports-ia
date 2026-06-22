 import "./App.css";
import { useState, useEffect } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";
import { db } from "./firebase";
import { addDoc, collection } from "firebase/firestore";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { buscarJogosAoVivo } from "./apiSportsDB";


function App() {
  const [filtro, setFiltro] = useState("Todos");
  const [favoritos, setFavoritos] = useState([]);
  const [mostrarLogin, setMostrarLogin] = useState(false);
  const [pagina, setPagina] = useState("jogos");
  const [usuario, setUsuario] =
  useState(localStorage.getItem("usuario") || "");
  const [ordem, setOrdem] = useState("ao-vivo");
  const [busca, setBusca] = useState("");
  const [email, setEmail] = useState("")
  const [menuUsuario, setMenuUsuario] = useState(false)
  const [senha, setSenha] = useState("")
  const [abrirAnalise, setAbrirAnalise] = useState(false);
  const [jogoSelecionado, setJogoSelecionado] = useState(null);
  const [jogos, setJogos] = useState([]);
  useEffect(() => {
  const carregarJogos = async () => {
    try {
      const dados = await buscarJogosAoVivo();

      console.log("JOGOS API:", dados);

      setJogos(dados);
    } catch (erro) {
      console.error("ERRO API:", erro);
    }
  };

  carregarJogos();

  const intervalo = setInterval(() => {
    carregarJogos();
  }, 30000);

  return () => clearInterval(intervalo);
}, []);
  const mostrarAnalise = async () => {
    const analise = {
  gols: Math.floor(Math.random() * 4) + 1,
  escanteios: Math.floor(Math.random() * 8) + 6,
  cartoes: Math.floor(Math.random() * 6) + 2,
  casa: Math.floor(Math.random() * 60) + "%",
  empate: Math.floor(Math.random() * 30) + "%",
  fora: Math.floor(Math.random() * 50) + "%",
};
  try {
    await addDoc(collection(db, "analises"), {
      jogo: jogoSelecionado.homeTeam + " x " + jogoSelecionado.awayTeam,
      gols: analise.gols,
      escanteios: analise.escanteios,
      cartoes: analise.cartoes,
      vencedor: analise.casa
    });

    console.log("Análise salva!");
    setAbrirAnalise(true);

  } catch (erro) {
    console.log(erro);
  }
}; 

const cadastrarUsuario = async () => {
  try {
    await createUserWithEmailAndPassword(auth, email, senha);

    alert("Conta criada com sucesso!");

    localStorage.setItem("usuario", email);
    setMostrarLogin(false);
  } catch (erro) {
    alert(erro.message);
  }
};

  return (
    <div className="container">

      <div className="navbar">
        <h2 className="logo">WF Sports IA</h2>

        <div className="menu">
          <button
  className="menu-btn"
  onClick={() => setPagina("jogos")}
>
  Jogos
</button>

<button
  className="menu-btn"
  onClick={() => setPagina("analises")}
>
  Análises
</button>
          <button
  className="menu-btn"
  onClick={() => email ? setMenuUsuario(!menuUsuario) : setMostrarLogin(true)}
>
  {usuario ? `👤 ${usuario}` : "Entrar"}
</button>
{menuUsuario && (
  <div className="login-box">
    <button
      className="menu-btn"
      onClick={() => {
        localStorage.removeItem("usuario");
setUsuario("");
setEmail("");
setMenuUsuario(false);
      }}
    >
      🚪 Sair
    </button>
  </div>
)}
        </div>
      </div>

      {pagina === "analises" && (
  <div className="analises-premium">
    <h1>📊 Análises Premium</h1>

    <div className="analise-card">
      🔥 Jogo Mais Quente: Flamengo x Palmeiras
    </div>

    <div className="analise-card">
      ⚽ Mais Gols Previstos: 3.5
    </div>

    <div className="analise-card">
      🚩 Mais Escanteios Previstos: 12
    </div>

    <div className="analise-card">
      🏆 Favorito do Dia: Flamengo
    </div>
  </div>
)}

{pagina === "jogos" && (
<>

      <h1>WF SPORTS IA</h1>
<h3>Jogos Ao Vivo</h3>
      <input
  className="pesquisa-input"
  type="text"
  placeholder="Pesquisar time..."
  value={busca}
  onChange={(e) => setBusca(e.target.value)}
/>
<select
  value={filtro}
  onChange={(e) => setFiltro(e.target.value)}
>
  <option>Todos</option>
<option>Brasileirão Serie A</option>
<option>Brasileirão Serie B</option>
<option>Serie C</option>
</select>

<p>Jogos encontrados: {jogos.length}</p>


      {jogos
  .filter(() => true)
  .sort((a, b) => {
  if (ordem === "alfabetica") {
    return a.strHomeTeam.localeCompare(b.strHomeTeam);
  }
  return 0;
})
 .map((jogo) => (
        <div className="jogo-item" key={jogo.idEvent}>

<p className="campeonato">
  🏆 {jogo.strLeague}
</p>

          <div className="times">
  <div className="linha-time">
   {/* <img
  src={jogo.teams?.home?.logo}
  className="escudo"
  alt=""
  onError={(e) => {
    e.target.style.display = "none";
  }}
/>*/}
<span>{jogo.strHomeTeam}</span>
  </div>

  <div className="linha-time">
    {/* <img
  src={jogo.teams?.home?.logo}
  className="escudo"
  alt=""
  onError={(e) => {
    e.target.style.display = "none";
  }}
/>*/}
<span>{jogo.strAwayTeam}</span>
  </div>
</div>

          <div className="placar-ao-vivo">

  <span className="ao-vivo">
    {jogo.strStatus === "FT"
      ? "FINALIZADO"
      : jogo.strStatus === "NS"
      ? "AGENDADO"
      : "AO VIVO"}
  </span>

  <div className="placar">
  <strong>{jogo.intHomeScore}</strong>
  <span>x</span>
  <strong>{jogo.intAwayScore}</strong>

</div>
<span className="tempo-jogo">
  {jogo.strStatus === "FT" ? "90'" : ""}
</span>

</div>

           <button
  className="analise-btn"
  onClick={() => {
  setJogoSelecionado({
    ...jogo, 
    analise: {
  gols: ((Number(jogo.intHomeScore || 0)) + (Number(jogo.intAwayScore || 0)) + 1).toFixed(1),

  escanteios: Math.floor(Math.random() * 6 + 6),

  cartoes: Math.floor(Math.random() * 4 + 2),

  casa: Math.floor(Math.random() * 30 + 40) + "%",

  empate: Math.floor(Math.random() * 20 + 15) + "%",

  fora: Math.floor(Math.random() * 30 + 20) + "%",

  favorito:
    (jogo.strHomeTeam || 0) >= (jogo.strAwayTeam || 0)
      ? jogo.intHomeScore
      : jogo.teams.away,

  escanteiosCasa: Math.floor(Math.random() * 5 + 3),

  escanteiosFora: Math.floor(Math.random() * 5 + 3),

  posseCasa: Math.floor(Math.random() * 20 + 45) + "%",

  posseFora: Math.floor(Math.random() * 20 + 35) + "%",

  chutesCasa: Math.floor(Math.random() * 10 + 5),

  chutesFora: Math.floor(Math.random() * 10 + 5),

  chutesGolCasa: Math.floor(Math.random() * 5 + 2),

  chutesGolFora: Math.floor(Math.random() * 5 + 2),
}
  });

  setAbrirAnalise(true);
}}
>
Análise IA
</button>

        </div>
      ))} 
{abrirAnalise && (
  <>
    <div className="overlay"></div>

    <div className="modal-analise">
      <h2>🤖 Análise IA</h2>
 <p>⚽ Gols previstos: {jogoSelecionado?.analise?.gols}</p>

<p>🚩 Escanteios previstos: {jogoSelecionado?.analise?.escanteios}</p>

<p>🟨 Cartões previstos: {jogoSelecionado?.analise?.cartoes}</p>

<p>🏠 Vitória Casa: {jogoSelecionado?.analise?.casa}</p>

<p>🤝 Empate: {jogoSelecionado?.analise?.empate}</p>

<p>✈️ Vitória Fora: {jogoSelecionado?.analise?.fora}</p>

<p>🔥 Favorito: {jogoSelecionado?.analise?.favorito}</p>

<p>🚩 Escanteios Casa: {jogoSelecionado?.analise?.escanteiosCasa}</p>

<p>🚩 Escanteios Fora: {jogoSelecionado?.analise?.escanteiosFora}</p>

<p>📊 Posse Casa: {jogoSelecionado?.analise?.posseCasa}</p>

<p>📊 Posse Fora: {jogoSelecionado?.analise?.posseFora}</p>

<p>🎯 Chutes Casa: {jogoSelecionado?.analise?.chutesCasa}</p>

<p>🎯 Chutes Fora: {jogoSelecionado?.analise?.chutesFora}</p>

<p>🥅 Chutes no Gol Casa: {jogoSelecionado?.analise?.chutesGolCasa}</p>

<p>🥅 Chutes no Gol Fora: {jogoSelecionado?.analise?.chutesGolFora}</p>

      <button onClick={() => setAbrirAnalise(false)}>
        Fechar
      </button>
    </div>
  </>
)}
</>

)}
{mostrarLogin && (
  <div className="login-modal">
    <div className="login-box">
      <h2>🔐 Login</h2>

      <input
  type="text"
  placeholder="Usuário"
  className="input-login"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

      <input
  type="password"
  placeholder="Senha"
  className="input-login"
  value={senha}
  onChange={(e) => setSenha(e.target.value)}
/>

      <button
  className="menu-btn"
  onClick={async () => {
  try {
    console.log(email);
console.log(senha);
  await signInWithEmailAndPassword(auth, email, senha);

  setUsuario(email);
  localStorage.setItem("usuario", email);
  setMostrarLogin(false);

  console.log("Login OK");

  alert("Login realizado com sucesso!");
  }
  catch (erro) {
  console.log(erro.code);
  console.log(erro.message);
  alert(erro.code);
}
}}
>
  Entrar
</button>

<button
  className="menu-btn"
  onClick={cadastrarUsuario}
>
  Criar Conta
</button>

      <button
        className="menu-btn"
        onClick={() => {
  localStorage.removeItem("usuario");
  setEmail("");
  setMenuUsuario(false);
}}
      >
        Fechar
      </button>
    </div>
  </div>
)}
    </div>
  );
}

export default App;