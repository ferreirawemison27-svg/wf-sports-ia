 const API_KEY = import.meta.env.VITE_API_FOOTBALL_KEY;

export async function buscarJogosAoVivo() {
  const resposta = await fetch(
    "https://v3.football.api-sports.io/fixtures?live=all",
    {
      headers: {
        "x-apisports-key": API_KEY,
      },
    }
  );

  const dados = await resposta.json();
  console.log("API COMPLETA:", JSON.stringify(dados, null, 2));

  return dados.response;
}
export async function buscarEstatisticasJogo(fixtureId) {
  const resposta = await fetch(
    `https://v3.football.api-sports.io/fixtures/statistics?fixture=${fixtureId}`,
    {
      headers: {
        "x-apisports-key": API_KEY,
      },
    }
  );

  const dados = await resposta.json();

  return dados.response;
}