import Footer from "./Componentes/Footer.jsx";

const faixas = [
  {
    titulo: 'The Last of Us (tema principal)',
    desc: 'Poucas notas de violão e silêncio. A síntese do tom frágil e solitário da franquia.',
    spotify: 'https://open.spotify.com/embed/track/285ieonEuLkll3zknYK2TY',
  },
  {
    titulo: 'Long, Long Time',
    desc: 'Canção do mundo de antes, ligada à história de Bill e Frank na série.',
    spotify: 'https://open.spotify.com/embed/track/1khA4hwhZD4HMecyE1e9U1',
  },
  {
    titulo: 'Never Let Me Down Again',
    desc: 'Faz parte do clima de estrada e de despedida que acompanha Joel.',
    spotify: 'https://open.spotify.com/embed/track/3QqONU0GW4byIClquChyf0',
  },
  {
    titulo: 'Future Days',
    desc: 'Uma das músicas que Ellie toca ao violão, ligada ao luto e à relação com Joel.',
    spotify: 'https://open.spotify.com/embed/track/22sDLvlzAJzH0BHiMSOfRP',
  },
  {
    titulo: 'Take On Me (cover)',
    desc: 'Na versão acústica, a canção pop vira um momento de ternura e esperança.',
    spotify: 'https://open.spotify.com/embed/track/2WfaOiMkCvy7F5fcp2zZ8L',
  },
  {
    titulo: 'Through the Valley',
    desc: 'Folk sombrio ligado à parte mais dura da história de Ellie.',
    spotify: 'https://open.spotify.com/embed/track/6YowAxI2HIbhAwumOqpldE',
  },
];

function Musica() {
  return (
    <>
    <main className="article-page">
      <div className="container">
        <article className="article-content">
          <header className="article-header">
            <span>♫ TRILHA SONORA</span>
            <h1 className="article-title">Os Acordes do Apocalipse</h1>
            <p className="article-excerpt">
              A música de The Last of Us não ilustra a história: ela fala no lugar dos personagens quando as palavras não bastam.
            </p>
          </header>

          <div className="article-hero-img">
            <img src="/imagens/elliemusica.png" alt="Trilha sonora de The Last of Us" />
          </div>

          <div className="article-body">
            <h2 className="stage-title">O violão de Gustavo Santaolalla</h2>
            <p>
              A identidade sonora da franquia nasce do trabalho do compositor argentino <strong>Gustavo Santaolalla</strong>. Em vez de orquestras épicas, ele apostou em poucas notas, silêncios longos e instrumentos de cordas como o ronroco e o violão. O resultado soa frágil e solitário, como o mundo em que Joel e Ellie vivem.
            </p>

            <h2 className="stage-title" style={{ marginTop: '60px' }}>Faixas marcantes</h2>
            <ul className="track-list">
              {faixas.map((f) => (
                <li key={f.titulo} className="track-item">
                  <div className="track-info">

                    {f.spotify && f.spotify !== 'COLE_O_LINK_AQUI' && (
                    <iframe
                        title={f.titulo}
                        src={f.spotify}
                        width="100%"
                        height="152"
                        frameBorder="0"
                        allow="encrypted-media"
                        loading="lazy"
                        style={{ marginTop: '12px', borderRadius: '8px' }}
                    ></iframe>
                    )}
                    <p className="track-desc">{f.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </main>

    <Footer />
    
    </>
  );
}

export default Musica;