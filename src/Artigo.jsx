import Footer from './Componentes/Footer.jsx';

function Artigo() {
  return (
    <>
      <header className="site-header">
        <nav className="container navbar">
          <a href="/" className="logo">THE LAST OF US</a>
        </nav>
      </header>

      <main className="article-page">
        <article className="container article-content">
          
          <header className="article-header">
            <span className="tag">Inimigos / Guia de Sobrevivência</span>
            <h1 className="article-title">O Avanço do Cordyceps: Tipos de Infectados</h1>
            <p className="article-excerpt">Conheça as terríveis fases da mutação causadas pelo fungo e como identificar cada ameaça no mundo arruinado.</p>
          </header>

          {/* ESTÁGIO 1: CORREDORES */}
          <div className="article-body">
            <h2 className="stage-title">Estágio 1: Corredores (Runners)</h2>
            
            <div className="article-hero-img">
              <img src="/imagens/corredor.png" alt="Infectado do tipo Corredor" />
            </div>

            <p>
              Os <strong>Corredores</strong> representam o trágico e violento primeiro estágio da infecção pelo <em>Cordyceps</em>. A transformação ocorre rapidamente, entre 12 a 48 horas após a mordida ou inalação de esporos. Neste estágio inicial, o fungo ataca o cérebro da vítima, assumindo o controle motor e amplificando a agressividade a níveis incontroláveis.
            </p>
            <p>
              Fisicamente, eles ainda mantêm a aparência humana, apresentando apenas lesões cutâneas, palidez extrema e olhos avermelhados. O detalhe mais perturbador dos Corredores é que <strong>a mente do hospedeiro muitas vezes ainda está consciente</strong>, aprisionada no próprio corpo. É comum ouvi-los chorar e gemer em agonia profunda quando não estão em combate.
            </p>
            <p>
              Conservam a velocidade, agilidade e visão intactas. Costumam caçar em hordas e atacam de forma desesperada qualquer pessoa não infectada. Embora sejam mais frágeis, ser encurralado por um grupo frenético é frequentemente fatal.
            </p>
          </div>

          {/* ESTÁGIO 2: PERSEGUIDORES */}
          <div className="article-body" style={{ marginTop: '60px' }}>
            <h2 className="stage-title">Estágio 2: Perseguidores (Stalkers)</h2>

            <div className="article-hero-img">
              <img src="/imagens/perseguidor.png" alt="Infectado do tipo Perseguidor" />
            </div>

            <p> 
              Os <strong>Perseguidores</strong> (<em>Stalkers</em>) representam a angustiante transição entre a agilidade dos Corredores e a cegueira aterradora dos Estaladores. A infecção se desenvolve no organismo entre <strong>duas semanas e um ano</strong>, tempo suficiente para que o <em>Cordyceps</em> irrompa de forma mais agressiva pelo crânio e pelo tronco da vítima, deteriorando grande parte da pele humana.
            </p>
            <p>
              O grande diferencial do Perseguidor é a sua <strong>inteligência tática perturbadora</strong>. Em vez de correrem desajeitadamente em sua direção, eles caçam no mais absoluto silêncio. Utilizam o cenário a seu favor: escondem-se atrás de coberturas, flanqueiam pelas sombras e aguardam pacientemente que você dê as costas para desferir uma emboscada fatal. Em locais com alta infestação fúngica, é comum encontrar Perseguidores literalmente <strong>fundidos às paredes</strong>, descolando-se da biomassa orgânica apenas quando a vítima se aproxima.
            </p>
            <p>
              Como conservam a visão parcial aliada a um início de ecolocalização (emitindo estalos baixos e sutis), eles desorientam quem tenta rastreá-los. O combate corpo a corpo contra eles é extremamente arriscado. A melhor estratégia de sobrevivência é manter as costas protegidas, usar o Modo de Escuta com atenção e responder imediatamente com armas de alto impacto e curto alcance — como a <strong>Escopeta</strong> ou <strong>Bombas de Pregos</strong>.
            </p>
          </div>

          {/* ESTÁGIO 3: ESTALADORES */}
          <div className="article-body" style={{ marginTop: '60px' }}>
            <h2 className="stage-title">Estágio 3: Estaladores (Clickers)</h2>

            <div className="article-hero-img">
              {/* Imagem do Estalador apontada para a pasta public/imagens */}
              <img src="/imagens/estalador.artigo.png" alt="Infectado do tipo Estalador com o rosto tomado pelo fungo" />
            </div>

            <p>
              Os <strong>Estaladores</strong> (<em>Clickers</em>) são o rosto mais icônico e aterrorizante do universo de The Last of Us, representando o temido terceiro estágio da infecção. Para chegar a este ponto, o hospedeiro precisa sobreviver com o fungo por pelo menos <strong>um ano</strong>. Durante esse tempo, a mutação atinge o seu ápice de brutalidade estrutural.
            </p>
            <p>
              O <em>Cordyceps</em> cresce desenfreadamente de dentro para fora, <strong>partindo o crânio da vítima ao meio</strong> e florescendo em grossas placas fúngicas duras como armaduras, que cobrem o rosto por completo. Devido a essa deformação extrema, eles não possuem mais olhos e são <strong>completamente cegos</strong>. Para compensar, desenvolveram um sistema impecável de ecolocalização.
            </p>
            <p>
              O apelido de "Estalador" vem dos horripilantes estalos e ruídos guturais que emitem constantemente. Eles usam o eco das ondas sonoras rebatendo no ambiente para mapear o espaço e localizar as presas com extrema precisão. Diferente dos Corredores, o combate corpo a corpo desarmado contra um Estalador é sinônimo de <strong>morte instantânea</strong> devido à sua força sobre-humana e mordida letal. A regra de ouro é o silêncio absoluto: evite o confronto esgueirando-se devagar, use tijolos e garrafas vazias para distraí-los em outra direção, ou elimine-os furtivamente utilizando uma <strong>faca confeccionada (shiv)</strong>.
            </p>
          </div>

        </article>
      </main>

      <Footer />
    </>
  );
}

export default Artigo;