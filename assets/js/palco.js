const SPOTIFY_PLAYLIST_URL = "https://open.spotify.com/playlist/7kBeGoWDq8w9egBPAz3TJv?si=1lBNp6TDRvKNCWMT1RV-YQ&utm_source=copy-link&pi=c2V9uNKkS-yBP&sci=spotify%3Acard-config%3A2hDsvnClOEMArfIE1MGWUb";

const CONTEUDO = {
  musicas: [
    { titulo: "This I Love", artista: "Guns N' Roses" },
    { titulo: "Don't Cry (Original)", artista: "Guns N' Roses" },
    { titulo: "Tennessee Whiskey", artista: "Chris Stapleton" },
    { titulo: "Wish You Were Here", artista: "Pink Floyd" },
    { titulo: "Outra Vida - Ao Vivo", artista: "Armandinho" },
    { titulo: "Vento No Litoral", artista: "Legião Urbana" },
    { titulo: "Codinome Beija-Flor", artista: "Cazuza" },
    { titulo: "Minha Vida", artista: "Rita Lee" },
    { titulo: "Amado", artista: "Vanessa Da Mata" },
    { titulo: "En Otra Vida", artista: "Yami Safdie, Lasso" },
    { titulo: "Depois", artista: "Marisa Monte" },
    { titulo: "A noite", artista: "Tiê" },
    { titulo: "Pra Você Guardei O Amor", artista: "Nando Reis, Ana Cañas" },
    { titulo: "Por Enquanto - Ao Vivo", artista: "Cássia Eller" },
    { titulo: "Hoje Lembrei Do Teu Amor", artista: "TIAGO IORC" },
    { titulo: "Um Amor Puro - Ao Vivo", artista: "Djavan" },
    { titulo: "Spring Waltz", artista: "" }
  ],
  filmes: [
    {
      tag: "Cena Clássica",
      titulo: "Referência Obrigatória de Tela Grande",
      trecho: "“Algumas coisas ficam com a gente mesmo quando os créditos sobem.”",
      recado: "Lembrei de você porque certas histórias e conversas viram cena marcante na memória."
    }
  ],
  poemas: [
    {
      tag: "Verso Livre",
      titulo: "Tempo Longo, Raiz Firme",
      trecho: "Não é a pressa do calendário\nque mede o que ficou de pé;\nhá laços que atravessam o silêncio\nsem perder o compasso.",
      recado: "Obrigado por fazer parte de uma história longa e importante. Que seu aniversário seja do tamanho do que você merece."
    }
  ]
};

const feed = document.getElementById("cardsFeed");
const tabButtons = document.querySelectorAll(".tab-btn");

function renderizarMusicas(faixas) {
  const itensHtml = faixas
    .map((musica, index) => {
      const numero = String(index + 1).padStart(2, "0");
      return `
        <li class="track-item">
          <span class="track-number">${numero}</span>
          <div class="track-info">
            <span class="track-name">${musica.titulo}</span>
            ${musica.artista ? `<span class="track-artist">${musica.artista}</span>` : ""}
          </div>
        </li>
      `;
    })
    .join("");

  feed.innerHTML = `
    <section class="playlist-banner">
      <div class="card-meta">
        <span>Trilha Completa</span>
      </div>
      <h2>Playlist no Spotify</h2>
      <p>
        A seleção completa para ouvir na íntegra, no seu tempo e sem interrupções.
      </p>
      <a
        class="spotify-btn"
        href="${SPOTIFY_PLAYLIST_URL}"
        target="_blank"
        rel="noopener noreferrer"
      >
        Abrir Playlist no Spotify
      </a>
    </section>

    <section class="tracklist-card" aria-label="Lista de músicas">
      <ol class="tracklist">
        ${itensHtml}
      </ol>
    </section>
  `;
}

function renderizarAba(categoria) {
  if (categoria === "musicas") {
    renderizarMusicas(CONTEUDO.musicas || []);
    return;
  }

  const itens = CONTEUDO[categoria] || [];

  feed.innerHTML = itens
    .map(
      (item) => `
      <article class="memory-card">
        <div class="card-meta">
          <span>${item.tag}</span>
        </div>
        <h2 class="card-title">${item.titulo}</h2>
        <div class="excerpt-box">${item.trecho}</div>
        <p class="tribute-note"><strong>Por que lembra você:</strong> ${item.recado}</p>
      </article>
    `
    )
    .join("");
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderizarAba(btn.dataset.tab);
  });
});

renderizarAba("musicas");