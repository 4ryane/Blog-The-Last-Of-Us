import { useState, useEffect } from 'react';
import Artigo from './Artigo.jsx';
import Personagens from './Personagens.jsx';
import Historia from './Historia.jsx';
import Faccoes from './Faccoes.jsx';
import Musica from './musica.jsx';
import Virus from './sobrevirus.jsx';
import Header from './Componentes/Header.jsx';
import Footer from './Componentes/Footer.jsx';

function App() {
  const [pagina, setPagina] = useState('inicio');

  // sobe a tela ao trocar de página
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pagina]);

  useEffect(() => {
    const handleScroll = () => {
      const parallaxChar = document.querySelector('#parallax-char');
      if (parallaxChar) {
        let scrollPosition = window.scrollY;
        const limiteMaximo = 120;
        let movimento = Math.min(scrollPosition * 0.4, limiteMaximo);
        parallaxChar.style.transform = `translateY(${movimento}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const musicaAberta = pagina === 'musica';

  const botaoVoltar = (
    <button onClick={() => setPagina('inicio')} style={btnVoltarStyle}>← Voltar</button>
  );

  let conteudo = null;

  if (pagina === 'artigo') {
    conteudo = <div>{botaoVoltar}<Artigo /></div>;
  } else if (pagina === 'personagens') {
    conteudo = <div>{botaoVoltar}<Personagens /></div>;
  } else if (pagina === 'historia') {
    conteudo = <div>{botaoVoltar}<Historia /></div>;
  } else if (pagina === 'faccoes') {
    conteudo = <div>{botaoVoltar}<Faccoes /></div>;
  } else if (pagina === 'sobrevirus') {
    conteudo = <div>{botaoVoltar}<Virus /></div>;
  } else if (pagina === 'inicio') {
  
    conteudo = (
      <>
      <Header paginaInicial onNavigate={setPagina} />

      <main>
        {/* SEÇÃO HERO (JOEL E ELLIE GIGANTES) */}
        <section className="hero">
          <div className="hero-shade"></div>
          <div className="container hero-content">
            <div className="hero-texto">
              <p className="eyebrow">Um blog de fãs sobre o que permanece</p>
              <h1 className="hero-title">THE LAST<br />OF US</h1>
              <p className="hero-subtitle">Sobrevivência, memória e humanidade em um mundo em ruínas</p>
            </div>
            <div className="hero-imagem">
              <img src="/imagens/joel-ellie.png" alt="Joel e Ellie" id="parallax-char" />
            </div>
          </div>
        </section>

        {/* OS 3 CARDS CINEMATOGRÁFICOS */}
        <section className="container destaques">
          <div className="section-header">
            <p className="eyebrow">Dossiê de Sobrevivência / 01</p>
            <h2 className="section-title">Explorar o Mundo</h2>
          </div>
          
          <div id="feed-cards" className="grid-cards">
            {/* Card 1: Infectados */}
            <article className="card">
              <img src="/imagens/estalador.png" alt="Estalador" />
              <div className="card-content">
                <span className="tag">Inimigos</span>
                <h3>O som do pesadelo: Tipos de infectados</h3>
                <p>Entenda as fases da mutação do Cordyceps ao longo dos anos.</p>
                <button onClick={() => setPagina('artigo')} className="btn-ler">Acessar Arquivo</button>
              </div>
            </article>

            {/* Card 2: Personagens */}
            <article className="card">
              <img src="/imagens/personagens.png" alt="Personagens" />
              <div className="card-content">
                <span className="tag">Sobreviventes</span>
                <h3>Marcados pelo fim: Suas histórias</h3>
                <p>Alianças, perdas e a psicologia das figuras mais importantes da franquia.</p>
                <button onClick={() => setPagina('personagens')} className="btn-ler">Acessar Arquivo</button>
              </div>
            </article>

            {/* Card 3: Cenários (Removido as facções daqui) */}
            <article className="card">
              <img src="/imagens/cenarios.png" alt="Cenários" />
              <div className="card-content">
                <span className="tag">Cenários</span>
                <h3>A natureza retoma as cidades</h3>
                <p>Quando as ruas se calam, raízes e folhas passam a contar outras histórias.</p>
                <button onClick={() => setPagina('historia')} className="btn-ler">Acessar Arquivo</button>
              </div>
            </article>
          </div>
        </section>

        {/* BANNER TELA CHEIA (HISTÓRIA) */}
        <section className="feature-banner">
          <div className="feature-banner-overlay"></div>
          <div className="feature-banner-content">
            <h2 className="feature-banner-title">A SAGA COMPLETA</h2>
            <p className="feature-banner-desc">
              O mundo que conhecíamos não existe mais. Entenda o colapso da civilização e a jornada de sacrifício, amor e vingança.
            </p>
            <button onClick={() => setPagina('historia')} className="btn-outline" style={{ cursor: 'pointer' }}>CONHEÇA A HISTÓRIA &rarr;</button>
          </div>
        </section>

        {/* TELA DIVIDIDA 50/50 (FACÇÕES) */}
        <section className="split-section">
          <div className="split-text">
            <span className="eyebrow">Grupos Armados e Seitas</span>
            <h2 className="split-title">O Mundo Dividido</h2>
            <p className="split-desc">
              Com a queda dos governos, os sobreviventes se organizaram em facções letais. Descubra os ideais da WLF (Lobos), o fanatismo religioso dos Serafitas (Cicatrizes) e a resistência rebelde dos Vaga-Lumes.
            </p>
            <button onClick={() => setPagina('faccoes')} className="btn-outline" style={{ cursor: 'pointer' }}>Conhecer as Facções</button>
          </div>
          <div className="split-image"></div>
        </section>


      </main>

      <Footer />
    </>
    );
  }

  return (
    <>
      {conteudo}

      {/* Música sempre montada: só é escondida, nunca removida */}
      <div style={{ display: musicaAberta ? 'block' : 'none' }}>
        {botaoVoltar}
        <Musica />
      </div>
    </>
  );
}

const btnVoltarStyle = {
  position: 'fixed', top: '15px', right: '20px', zIndex: 1000, padding: '8px 16px', background: '#ffffff', color: '#000000', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
};

export default App;