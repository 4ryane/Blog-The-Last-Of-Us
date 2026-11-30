import Header from './Componentes/Header.jsx';
import Footer from './Componentes/Footer.jsx';

function Faccoes() {
  return (
    <>
      <Header />

      <main className="article-page">
        <article className="container article-content" style={{ paddingTop: '60px', paddingBottom: '80px' }}>
          
          <header className="article-header">
            <span className="tag">Dossiê / Grupos Armados e Seitas</span>
            <h1 className="article-title">O Mundo Dividido</h1>
            <p className="article-excerpt">Com a queda dos governos, os sobreviventes se organizaram em facções letais. Descubra os ideais da WLF, o fanatismo religioso dos Serafitas e a resistência rebelde dos Vaga-Lumes.</p>
          </header>

          {/* ================= THE LAST OF US PARTE I ================= */}
          <div className="section-header" style={{ marginTop: '60px', marginBottom: '40px' }}>
            <span className="eyebrow">Capítulo I</span>
            <h2 className="section-title" style={{ borderBottom: '2px solid #555', paddingBottom: '10px' }}>The Last of Us (Parte I)</h2>
          </div>

          <div className="article-body">
            {/* FEDRA */}
            <h2 className="stage-title">FEDRA (Agência Federal de Resposta a Desastres)</h2>
            <p>
              Após o surto do Cordyceps em 2013, o governo dos Estados Unidos dissolveu os poderes civis e entregou o controle total do país aos militares da FEDRA. Eles estabeleceram Zonas de Quarentena muradas nas grandes metrópoles para proteger o que restou da população, governando sob lei marcial rígida. Dentro das zonas, os civis vivem em um estado policial marcado por toques de recolher, cartões de racionamento de comida extremamente limitados e trabalhos forçados para manter as defesas da cidade.
            </p>
            <p>
              A execução sumária é aplicada para qualquer infração grave, incluindo testes positivos para a infecção ou suspeitas de rebelião. Entre os membros notáveis vistos na história estão o Capitão Kwong, que comandava o internato militar em Boston onde Ellie estudava antes de fugir, e Riley Abel, que chegou a ser recrutada para a escola preparatória da FEDRA antes de desertar para se juntar aos rebeldes. Com o passar das décadas, a escassez de recursos e a corrupção interna fizeram com que muitas Zonas de Quarentena caíssem diante de revoltas populares, deixando a FEDRA isolada e em declínio.
            </p>

            {/* VAGA-LUMES */}
            <h2 className="stage-title" style={{ marginTop: '60px' }}>Vaga-lumes (Fireflies)</h2>
            <p>
              Os Vaga-lumes surgiram como uma milícia revolucionária clandestina liderada por Marlene, operando sob o lema "Procure a Luz". O grupo nasceu da revolta contra a tirania da FEDRA, tendo como objetivo principal restaurar os ramos democráticos do governo americano e, acima de tudo, encontrar uma vacina para a infecção por meio de pesquisas científicas. Embora se considerassem libertadores, atuavam por meio de células de guerrilha urbana que realizavam ataques a bomba contra postos militares, o que fazia a população comum enxergá-los muitas vezes como terroristas.
            </p>
            <p>
              A organização contou com figuras centrais como Tommy Miller (irmão de Joel, que abandonou o grupo por desilusão com seus métodos), o contrabandista Robert, o cirurgião-chefe Jerry Anderson e sua filha Abby Anderson, além da jovem Riley Abel e da própria mãe de Ellie, Anna, que era amiga íntima de Marlene. A facção sofreu baixas devastadoras ao longo dos anos devido à repressão militar e desmoronou completamente em Salt Lake City, quando Joel massacrou sua principal equipe médica e liderança para impedir que Ellie fosse sacrificada na criação da cura.
            </p>
            
            <div className="article-hero-img">
              <img src="/imagens/vagalumelogo.png" alt="Símbolo dos Vaga-lumes" />
            </div>

            {/* CAÇADORES */}
            <h2 className="stage-title" style={{ marginTop: '60px' }}>Caçadores (Hunters)</h2>
            <p>
              O termo Caçadores não representa um exército unificado, mas sim coalizões independentes de civis armados que tomaram o controle de cidades inteiras após derrubarem a FEDRA. O caso mais notório ocorreu em Pittsburgh, onde a população faminta se rebelou com a ajuda dos Vaga-lumes, mas logo expulsou seus aliados para instaurar um regime próprio baseado exclusivamente na lei do mais forte.
            </p>
            <p>
              Sem qualquer ideologia política ou desejo de reconstruir a sociedade, os Caçadores sobreviveram saqueando e matando qualquer pessoa de fora que cruzasse seu território, a quem chamam pejorativamente de "turistas". Embora operem como uma massa anônima de saqueadores que utilizam carros abandonados e falsos pedidos de socorro para emboscar viajantes, a facção é diretamente conectada ao passado de Joel e Tommy, já que Joel admitiu ter atuado do "outro lado" dessas emboscadas nos primeiros anos após o surto para sobreviver, antes de se tornar contrabandista.
            </p>

            {/* CANIBAIS */}
            <h2 className="stage-title" style={{ marginTop: '60px' }}>Canibais de Silver Lake (Grupo do David)</h2>
            <p>
              Este grupo é uma comunidade fechada de sobreviventes que se estabeleceu em um resort nevado nas montanhas do Colorado, liderada por um homem manipulador e carismático chamado David e seu braço direito, James. Sob uma fachada de hospitalidade, ordem e discurso religioso, a comunidade enfrentava uma crise severa de escassez de alimentos durante o rigoroso inverno.
            </p>
            <p>
              Para evitar a morte por inanição, David guiou o grupo para o canibalismo sistemático, passando a caçar viajantes desavisados e a armazenar carne humana em um açougue improvisado no complexo turístico. A maioria dos moradores comuns da comunidade desconhecia a origem da carne que consumia, enquanto um núcleo restrito de homens armados mantinha o esquema funcionando através do medo e da violência até que Ellie e Joel exterminaram sua liderança.
            </p>

            <div className="article-hero-img">
              <img src="/imagens/hunter.png" alt="Canibais de Silver Lake" />
            </div>
          </div>

          {/* ================= THE LAST OF US PARTE II ================= */}
          <div className="section-header" style={{ marginTop: '80px', marginBottom: '40px' }}>
            <span className="eyebrow">Capítulo II</span>
            <h2 className="section-title" style={{ borderBottom: '2px solid #555', paddingBottom: '10px' }}>The Last of Us Part II</h2>
          </div>

          <div className="article-body">
            {/* WLF */}
            <h2 className="stage-title">WLF (Frente de Libertação de Washington / "Wolves")</h2>
            <p>
              A WLF é uma massiva força paramilitar baseada em Seattle. Originalmente fundada pelos civis Emma e Jason Patterson como uma resposta pacífica contra os abusos da FEDRA local, a facção se radicalizou após a execução de seus fundadores e assumiu uma postura militarista sob o comando implacável de Isaac Dixon, um ex-fuzileiro naval. Isaac liderou uma guerrilha sangrenta que aniquilou o exército da FEDRA em Seattle, confiscando todo o seu arsenal pesado, veículos blindados e munições.
            </p>
            <p>
              Os Lobos transformaram o estádio de futebol americano da cidade em uma fortaleza autossuficiente e absorveram antigos membros dos Vaga-lumes de Salt Lake City, incluindo Abby Anderson, Owen Moore, Mel, Manny Alvarez, Nora Harris, Jordan, Nick e Leah. Sob o lema "Que sua sobrevivência seja longa, que sua morte seja rápida", a WLF adota uma política de tolerância zero, executando sumariamente qualquer invasor que entre em Seattle.
            </p>

            <div className="article-hero-img">
              <img src="/imagens/wfl.png" alt="Símbolo da WLF" />
            </div>

            {/* SERAFITAS */}
            <h2 className="stage-title" style={{ marginTop: '60px' }}>Serafitas (Seraphites / "Cicatrizes")</h2>
            <p>
              Os Serafitas são uma seita religiosa primitivista e fanática que habita uma ilha isolada na costa de Seattle, travando uma guerra civil brutal contra a WLF pelo controle da região. O culto foi fundado por uma mulher conhecida apenas como A Profetisa, que pregava que o surto do Cordyceps foi um castigo divino causado pelo pecado da humanidade e sua dependência pela tecnologia do velho mundo.
            </p>
            <p>
              Após a Profetisa ser capturada e executada pela WLF, os Anciões do culto a transformaram em mártir e militarizaram seus ensinamentos. Os Serafitas rejeitam eletricidade e armas modernas, vestem roupas rústicas, raspam a cabeça e cortam as próprias bochechas para criar cicatrizes rituais, comunicando-se em combate por meio de um sistema complexo de assobios. Entre os membros que ganharam destaque na trama estão os irmãos desertores Yara e Lev (que fugiram do culto após Lev desafiar as tradições rígidas de gênero e papel social da seita), além de guerreiros brutais como Emily, que quase executou Abby.
            </p>

            <div className="article-hero-img">
              <img src="/imagens/serafita.png" alt="Símbolo dos Serafitas" />
            </div>

            {/* MATRACAS */}
            <h2 className="stage-title" style={{ marginTop: '60px' }}>Matracas (Rattlers)</h2>
            <p>
              Baseados na cidade costeira de Santa Bárbara, Califórnia, os Matracas representam o nível mais extremo de degradação moral do mundo pós-apocalíptico. Sem qualquer pretensão religiosa, militar ou comunitária, eles operam como uma gangue de mercenários escravagistas altamente armados com equipamentos táticos.
            </p>
            <p>
              Estabelecidos em um grande resort de luxo na costa, eles passam os dias caçando sobreviventes nômades pelas estradas para capturá-los, utilizando infectados acorrentados como cães de guarda e crucificando prisioneiros na praia. A liderança local contava com figuras sádicas como o "Gordo" (Fat Geralt), o brutamontes responsável por capturar Abby e Lev após uma emboscada na cidade, além de outros membros do alto escalão como Tyler, que guardavam os prisioneiros nas celas do resort até a invasão solitária de Ellie.
            </p>
          </div>

        </article>
      </main>

      <Footer />
    </>
  );
}

export default Faccoes;