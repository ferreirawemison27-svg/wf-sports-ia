 export async function buscarJogosAoVivo() {
  const resposta = await fetch(
    "https://www.thesportsdb.com/api/v1/json/3/eventsday.php?d=2026-06-21&s=Soccer"
  );

  const dados = await resposta.json();

  console.log("SPORTSDB:", dados);

  return dados.events || [];
}