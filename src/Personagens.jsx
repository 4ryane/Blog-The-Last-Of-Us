import Footer from './Componentes/Footer.jsx';

function Personagens() {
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
            <span className="tag">Dossiê / Sobreviventes</span>
            <h1 className="article-title">Joel e Ellie: Vínculos Moldados pela Sobrevivência</h1>
            <p className="article-excerpt">Conheça os protagonistas e figuras marcantes que definiram a trajetória de humanidade e vingança no mundo devastado.</p>
          </header>

          <div className="section-header" style={{ marginTop: '50px', marginBottom: '30px' }}>
            <span className="eyebrow">Capítulo I</span>
            <h2 className="section-title" style={{ borderBottom: '2px solid #555', paddingBottom: '10px' }}>The Last of Us - Parte I</h2>
          </div>

          {/* ================= ELLIE ================= */}
          <div className="article-body" style={{ marginTop: '40px' }}>
            <h2 className="stage-title">Ellie Williams <span style={{ fontSize: '1.1rem', color: '#888', fontWeight: 'normal' }}>(interpretada por Ashley Johnson)</span></h2>
            
            <div className="article-hero-img">
              <img src="/imagens/ellie.artigo.png" alt="Ellie Williams" />
            </div>

            <blockquote className="quote-box">
              <p className="quote-text">“Depois de tudo que passamos... Tudo que eu fiz, não pode ser em vão.”</p>
              <span className="quote-author">— Ellie Williams</span>
            </blockquote>

            <p>
              Nascida em Boston no dia 14 de abril de 2019, Ellie Williams nunca conheceu o mundo antes do colapso e cresceu como uma órfã sob a rígida e opressiva tutela militar da FEDRA. Sua vida muda drasticamente aos 14 anos quando, após ser mordida por um infectado ao lado de sua melhor amiga e primeiro amor, Riley Abel, ela descobre ser milagrosamente imune ao fungo Cordyceps.
            </p>
            <p>
              Essa revelação a coloca sob a proteção de Joel Miller, um contrabandista amargurado contratado para levá-la cruzando os Estados Unidos até os Vagalumes, um grupo rebelde que pretendia usar seu cérebro para criar uma vacina. Ao longo de um ano de perigos brutais e perdas devastadoras, o que era apenas uma missão de contrabando transforma-se em um laço inquebrável de pai e filha, culminando no momento em que Joel chacinou o hospital dos Vagalumes para salvá-la da cirurgia fatal, mentindo para ela sobre a existência de outros imunes.
            </p>
            <p>
              Anos mais tarde, vivendo na comunidade pacífica de Jackson, Wyoming, Ellie tenta construir uma vida normal e inicia um profundo relacionamento romântico com Dina, sua namorada e companheira de vida. No entanto, a farsa de Joel é brutalmente desmascarada, abalando a confiança entre os dois pouco antes de Joel ser torturado e assassinado na frente de Ellie por Abby Anderson, a filha do médico dos Vagalumes que faria a cirurgia.
            </p>
            <p>
              Consumida por um luto violento, estresse pós-traumático e uma sede implacável de vingança, Ellie abandona Dina e seu filho pequeno para caçar Abby e seus amigos pelas ruínas inundadas de Seattle. Sua obsessão a leva a um ciclo autodestrutivo de violência onde ela perde quase tudo — incluindo a própria família e a capacidade de tocar o violão que Joel lhe deu —, até que, em um confronto final e agonizante nas praias de Santa Barbara, ela decide quebrar o ciclo de ódio e poupar a vida de Abby, encontrando finalmente o espaço para perdoar a si mesma e começar a processar a dolorosa perda de sua verdadeira figura paterna.
            </p>

            {/* CAIXA DE FICHA TÉCNICA DA ELLIE */}
            <div style={{ marginTop: '40px', padding: '25px', backgroundColor: '#050505', border: '1px solid #1a1a1a', borderRadius: '4px' }}>
              <h3 style={{ color: '#fff', marginBottom: '15px', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '1px solid #222', paddingBottom: '10px' }}>Ficha Técnica</h3>
              <ul style={{ color: '#ccc', lineHeight: '1.8', paddingLeft: '20px', fontSize: '0.95rem' }}>
                <li><strong>Outros Nomes:</strong> Garota/Menininha (por Joel), Novata (por Riley), El (por Dina), Coelhinha (por David), Mestra do Tijolo/Rebanho.</li>
                <li><strong>Nascimento:</strong> Janeiro–Abril, 2019</li>
                <li><strong>Idade:</strong> 13 (American Dreams), 14 (Parte I), 19 (Parte II)</li>
                <li><strong>Status e Ocupação:</strong> Viva / Patrulheira de Jackson</li>
                <li><strong>Afiliações:</strong> Comunidade de Jackson, Vagalumes (anteriormente), FEDRA (escola preparatória).</li>
                <li><strong>Relações:</strong> Anna (mãe), Joel Miller (pai substituto), Dina (namorada), JJ (filho adotado), Cat (ex-namorada).</li>
                <li><strong>Residência:</strong> Jackson, WY / The Farm, WY (anteriormente) / Boston, MA (anteriormente)</li>
                <li><strong>Descrição Física:</strong> Feminino, 165 cm, Cabelo castanho-avermelhado, Olhos verdes.</li>
                <li><strong>Aparições:</strong> The Last of Us (I, II e Left Behind), American Dreams.</li>
              </ul>
            </div>

            {/* CAIXA DE CURIOSIDADES DA ELLIE */}
            <div style={{ marginTop: '20px', padding: '25px', backgroundColor: '#050505', borderLeft: '3px solid #555', borderRadius: '4px' }}>
              <h3 style={{ color: '#fff', marginBottom: '15px', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Curiosidades de Bastidores e Lore</h3>
              <ul style={{ color: '#ccc', lineHeight: '1.7', paddingLeft: '20px', fontSize: '0.95rem' }}>
                <li style={{ marginBottom: '12px' }}><strong>A Polêmica da Aparência:</strong> Quando o primeiro trailer de The Last of Us foi lançado em 2011, a aparência de Ellie era extremamente parecida com a do ator Elliot Page (que na época se identificava como Ellen Page). Como o ator estava estrelando outro jogo da Sony na mesma época (Beyond: Two Souls), a Naughty Dog modificou o rosto de Ellie para que ela se parecesse mais com a sua verdadeira dubladora e atriz de captura de movimentos, Ashley Johnson.</li>
                <li style={{ marginBottom: '12px' }}><strong>O Significado do Sobrenome:</strong> O sobrenome de Ellie nunca é dito em voz alta nos jogos ou na série. No entanto, ele foi revelado originalmente de forma acidental em um manual japonês do jogo e, mais tarde, confirmado oficialmente na série da HBO: seu nome completo é Ellie Williams. Trata-se de uma homenagem direta a Ken e Roberta Williams, criadores da lendária desenvolvedora de jogos Sierra Entertainment.</li>
                <li style={{ marginBottom: '12px' }}><strong>A Explicação da Imunidade:</strong> Embora os jogos deixem um mistério científico no ar, a série da HBO explicou exatamente por que Ellie é imune. No dia em que nasceu, sua mãe (Anna) foi mordida por um infectado segundos antes de cortar o cordão umbilical. Isso fez com que o corpo de Ellie recebesse uma quantidade mínima de fungo Cordyceps logo no primeiro suspiro, agindo como uma espécie de vacina natural que impede que novos fungos a dominem.</li>
                <li style={{ marginBottom: '12px' }}><strong>Ela Não Sabe Nadar (e Odeia Água):</strong> Uma das mecânicas mais marcantes do primeiro jogo é Joel ter que carregar Ellie em paletes de madeira na água, pois ela não sabe nadar. O que poucos sabem é que esse medo de água profunda veio de um trauma de infância: em Boston, ela caiu em um grande cano de escoamento cheio de água e quase se afogou antes de ser resgatada. Ela só aprende a nadar anos depois, durante o intervalo entre o primeiro e o segundo jogo.</li>
                <li style={{ marginBottom: '12px' }}><strong>O Segredo por Trás da Tatuagem:</strong> Em The Last of Us Part II, Ellie usa uma tatuagem de uma mariposa e ramos de samambaia no braço direito. Além de ser uma escolha estética linda, a tatuagem tem uma utilidade crucial: serve para esconder a cicatriz da mordida de infectado que ela sofreu na infância, evitando que as pessoas descubram sua imunidade e entrem em pânico.</li>
                <li><strong>Paixão por Espaço e Quadrinhos:</strong> Ellie é uma nerd assumida do mundo pós-apocalíptico. Ela é obcecada pela saga de quadrinhos ficcional Savage Starlight (da qual você pode colecionar edições no jogo) e tem o grande sonho de infância de se tornar astronauta, o que rende uma das cenas mais emocionantes e inesquecíveis da franquia no museu de ciência em Part II.</li>
              </ul>
            </div>
          </div>

          {/* ================= JOEL ================= */}
          <div className="article-body" style={{ marginTop: '80px' }}>
            <h2 className="stage-title">Joel Miller <span style={{ fontSize: '1.1rem', color: '#888', fontWeight: 'normal' }}>(interpretado por Troy Baker)</span></h2>

            <div className="article-hero-img">
              <img src="/imagens/joel.artigo.png" alt="Joel Miller" />
            </div>

            <blockquote className="quote-box">
              <p className="quote-text">“Se de alguma forma o Senhor me desse uma segunda chance naquele momento... eu faria tudo de novo.”</p>
              <span className="quote-author">— Joel Miller</span>
            </blockquote>

            <p>
              Nascido em Austin, Texas, no dia 26 de setembro de 1984, Joel Miller era um pai solo trabalhador da construção civil cuja vida foi despedaçada em 2013, quando o surto do fungo Cordyceps eclodiu e sua filha de doze anos, Sarah, foi assassinada por um soldado militar durante a fuga. O trauma transformou Joel em um homem brutal, cínico e emocionalmente apático que, ao longo de duas décadas caóticas de sobrevivência pura, atuou como caçador impiedoso e, mais tarde, como um dos contrabandistas mais temidos do mercado negro da Zona de Quarentena de Boston ao lado de sua parceira Tess.
            </p>
            <p>
              Sua existência mecânica ganha um novo propósito no verão de 2033 quando, após a morte de Tess, ele se vê obrigado a cumprir a promessa de escoltar a jovem imune Ellie Williams cruzando um território americano devastado e repleto de facções hostis e infectados. O que começou como um fardo comercial gradualmente rompeu a muralha emocional de Joel, despertando seu instinto paternal adormecido à medida que Ellie preenchia o vazio deixado por Sarah.
            </p>
            <p>
              Ao chegarem ao hospital dos Vagalumes em Salt Lake City e descobrir que a extração da vacina exigiria uma cirurgia médica fatal na garota, Joel tomou a decisão extrema de chacinar o hospital inteiro, resgatando Ellie inconsciente e mentindo sistematicamente para ela de que a cura era impossível e que os cientistas haviam desistido. Anos depois, vivendo na próspera comunidade de Jackson, Wyoming, Joel conseguiu experimentar a paz e a reconstrução de sua humanidade, chegando a restabelecer laços com seu irmão Tommy e ensinando Ellie a tocar violão, embora a relação com a jovem tenha sido profundamente abalada quando ela descobriu a verdade sobre o massacre do hospital.
            </p>
            <p>
              O peso de seu passado violento finalmente o alcançou no início de 2034, quando o vilarejo foi infiltrado por Abby Anderson — filha do cirurgião-chefe que Joel matou para salvar Ellie —, culminando em um emboscada brutal onde Joel foi torturado e assassinado na frente de sua filha adotiva, deixando um legado complexo de egoísmo amoroso que desencadeou uma guerra de vingança e redefiniu o destino de todos ao seu redor.
            </p>

            {/* CAIXA DE FICHA TÉCNICA DO JOEL */}
            <div style={{ marginTop: '40px', padding: '25px', backgroundColor: '#050505', border: '1px solid #1a1a1a', borderRadius: '4px' }}>
              <h3 style={{ color: '#fff', marginBottom: '15px', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '1px solid #222', paddingBottom: '10px' }}>Ficha Técnica</h3>
              <ul style={{ color: '#ccc', lineHeight: '1.8', paddingLeft: '20px', fontSize: '0.95rem' }}>
                <li><strong>Outros Nomes:</strong> Texas (Por Tess), Coroa (Por Henry), Cara louco (Pelos Canibais), Velho Idiota (Por Abby)</li>
                <li><strong>Nascimento:</strong> 26 de setembro, em meados de 1980 — Austin, Texas, EUA</li>
                <li><strong>Estado e Morte:</strong> Morto em 2 de março de 2038 (Casa dos Baldwin, Wyoming)</li>
                <li><strong>Causa da Morte:</strong> Torturado e morto por Abby</li>
                <li><strong>Ocupação:</strong> Carpinteiro (Antes do surto), Contrabandista da Zona de Quarentena (2033), Patrulheiro de Jackson (2034-2038)</li>
                <li><strong>Parentes:</strong> Tommy Miller (Irmão), Maria (Cunhada), Sarah Miller (Filha), Ellie ("Segunda" filha)</li>
                <li><strong>Descrição Física:</strong> Masculino, Caucasiano (Americano), Cabelos grisalhos, Olhos castanhos</li>
              </ul>
            </div>

            {/* CAIXA DE CURIOSIDADES DO JOEL */}
            <div style={{ marginTop: '20px', padding: '25px', backgroundColor: '#050505', borderLeft: '3px solid #555', borderRadius: '4px' }}>
              <h3 style={{ color: '#fff', marginBottom: '15px', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Curiosidades de Bastidores e Lore</h3>
              <ul style={{ color: '#ccc', lineHeight: '1.7', paddingLeft: '20px', fontSize: '0.95rem' }}>
                <li style={{ marginBottom: '12px' }}><strong>O Dublador de Peso:</strong> Joel ganhou vida através da atuação e da voz do lendário ator Troy Baker nos jogos. Baker revelou em entrevistas que se baseou fortemente em sua própria visão de um "homem que não tem mais nada a perder" e que a famosa cena da morte de Sarah no prólogo do jogo foi gravada tantas vezes que ele e a equipe choraram exaustos no set de captura de movimentos.</li>
                <li style={{ marginBottom: '12px' }}><strong>O Relógio Quebrado:</strong> O relógio de pulso que Joel usa obsessivamente durante todo o primeiro e segundo jogo foi o último presente de aniversário dado por sua filha Sarah, momentos antes do surto. Mesmo estando completamente quebrado e com o vidro rachado devido ao tiro que matou a menina, Joel se recusou a tirá-lo do braço por mais de vinte anos, sendo seu principal elo físico com o passado.</li>
                <li style={{ marginBottom: '12px' }}><strong>Problemas de Saúde Físicos:</strong> O peso da idade e das duas décadas de combate brutal deixaram sequelas reais em Joel. Nos diários e arquivos de The Last of Us Part II, é revelado que ele sofria de dores severas crônicas nas costas devido aos anos de carregamento de peso e quedas, além de ter uma perda auditiva considerável em um dos ouvidos por conta dos inúmeros tiroteios em ambientes fechados sem proteção.</li>
                <li style={{ marginBottom: '12px' }}><strong>Quase um Cantor de Sucesso:</strong> Antes do apocalipse fúngico destruir o mundo em 2013, o grande sonho de juventude de Joel era se tornar um músico profissional. Ele colecionava guitarras e violões em sua casa no Texas e pretendia seguir carreira artística, uma paixão sufocada pelo trauma que ele só teve a coragem de resgatar duas décadas depois, ao construir um violão do zero para ensinar Ellie a tocar em Jackson.</li>
                <li><strong>Mudança Física na Série:</strong> Na adaptação de TV da HBO, o ator Pedro Pascal interpreta uma versão ligeiramente diferente do personagem em termos físicos. Diferente do Joel do jogo (que é retratado quase como um super-humano imparável capaz de estrangular inimigos em sequência), o Joel da série é mostrado de forma mais realista e vulnerável, sofrendo de crises de ansiedade, ataques de pânico e joelhos severamente desgastados.</li>
              </ul>
            </div>
          </div>

          {/* ================= TESS ================= */}
          <div className="article-body" style={{ marginTop: '80px' }}>
            <h2 className="stage-title">Tess <span style={{ fontSize: '1.1rem', color: '#888', fontWeight: 'normal' }}>(interpretada por Annie Wersching)</span></h2>

            <div className="article-hero-img">
              <img src="/imagens/tess.artigo.png" alt="Tess" />
            </div>

            <blockquote className="quote-box">
              <p className="quote-text">“Eu posso ganhar algum tempo pra você, mas você tem que correr... Eu não vou me transformar em uma daquelas coisas. Anda. Facilita pra mim.”</p>
              <span className="quote-author">— Tess</span>
            </blockquote>

            <p>
              Nascida em Rockford, Illinois, no dia 26 de fevereiro de 1982, <strong>Theresa "Tess" Servopoulos</strong> teve sua juventude e planos interrompidos abruptamente em setembro de 2013, quando o surto do fungo <em>Cordyceps</em> destruiu a sociedade civilizada. Nos anos caóticos que se seguiram ao colapso, ela perdeu sua família e foi forçada a se deslocar para o leste, sobrevivendo à base de pura astúcia até se estabelecer na Zona de Quarentena de Boston, um dos últimos redutos controlados pelos militares.
            </p>
            <p>
              Foi nesse ambiente hostil de miséria e opressão que ela conheceu Joel Miller, um homem que também carregava o trauma de ter perdido a filha no início da pandemia. Unidos pelo instinto de sobrevivência e pela frieza necessária para operar nas sombras, os dois formaram uma das parcerias de contrabando mais temidas e eficientes do mercado negro da Área 4. Enquanto Joel entrava com a força bruta e a intimidação física, Tess era a mente estratégica, a negociadora perspicaz e a líder tática da dupla. A relação deles transcendeu os negócios, transformando-se em uma profunda lealdade mútua misturada a sentimentos românticos implícitos que nunca precisaram ser verbalizados para existir.
            </p>
            <p>
              Essa longa e brutal rotina muda drasticamente no verão de 2033, quando, ao tentarem recuperar um carregamento de armas roubado por um negociante chamado Robert, eles cruzam o caminho de Marlene, a líder dos Vagalumes. Ferida, Marlene propõe devolver o armamento com uma condição: Tess e Joel precisam contrabandear uma jovem de 14 anos, Ellie, para fora da cidade. O que parecia apenas mais um serviço de rotina ganha contornos dramáticos quando eles descobrem que Ellie foi mordida por um infectado, mas permanece imune.
            </p>
            <p>
              Enquanto Joel reage com total ceticismo, Tess, cansada de uma vida vazia de crimes e perdas, decide abraçar a esperança e enxerga na garota a chance real de redenção para a humanidade e para o próprio passado deles. Ela convence Joel a seguir em frente, mas a jornada atinge seu trágico fim no Capitólio de Boston, onde encontram os Vagalumes mortos. É nesse momento que Tess revela ter sido mordida horas antes durante um confronto. Sabendo que seu tempo acabou e que a imunidade de Ellie é real, ela implora para que Joel termine a missão e fica para trás no prédio, sacrificando a própria vida para atrasar as forças inimigas e garantir a fuga dos dois.
            </p>

            {/* CAIXA DE FICHA TÉCNICA DA TESS */}
            <div style={{ marginTop: '40px', padding: '25px', backgroundColor: '#050505', border: '1px solid #1a1a1a', borderRadius: '4px' }}>
              <h3 style={{ color: '#fff', marginBottom: '15px', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '1px solid #222', paddingBottom: '10px' }}>Ficha Técnica</h3>
              <ul style={{ color: '#ccc', lineHeight: '1.8', paddingLeft: '20px', fontSize: '0.95rem' }}>
                <li><strong>Nascimento:</strong> Início a meados dos anos 90</li>
                <li><strong>Idade:</strong> Final dos anos 30 ao início dos anos 40</li>
                <li><strong>Status e Morte:</strong> Falecida (Verão, 2033) em Boston, MA — Baleada pelos militares</li>
                <li><strong>Ocupação:</strong> Contrabandista</li>
                <li><strong>Afiliações:</strong> Contrabandistas, Joel, Bill, Ellie, Marlene</li>
                <li><strong>Residência:</strong> Boston, Massachusetts, U.S.</li>
                <li><strong>Armas Usadas:</strong> Pistola 9mm, 2x4 (Pedaço de pau)</li>
                <li><strong>Descrição Física:</strong> Feminino, Caucasiana (Americana), Cabelo castanho, Olhos avelã</li>
                <li><strong>Aparições:</strong> The Last of Us, The Last of Us: One Night Live</li>
              </ul>
            </div>

            {/* CAIXA DE CURIOSIDADES DA TESS */}
            <div style={{ marginTop: '20px', padding: '25px', backgroundColor: '#050505', borderLeft: '3px solid #555', borderRadius: '4px' }}>
              <h3 style={{ color: '#fff', marginBottom: '15px', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Curiosidades de Bastidores e Lore</h3>
              <ul style={{ color: '#ccc', lineHeight: '1.7', paddingLeft: '20px', fontSize: '0.95rem' }}>
                <li style={{ marginBottom: '12px' }}><strong>A Vilã Original:</strong> No primeiro rascunho de roteiro da Naughty Dog, Tess seria a grande antagonista do jogo. Ela perseguiria Joel e Ellie por toda a América em busca de vingança pela morte de seu irmão, sendo morta por Ellie no clímax da história.</li>
                <li style={{ marginBottom: '12px' }}><strong>Passado Sombrio Ocultado:</strong> Os criadores revelaram no podcast oficial da obra que o passado planejado para Tess envolvia um marido e um filho pequenos infectados no início do surto. Ela teve a força de matar o marido, mas não conseguiu fazer o mesmo com o filho, trancando-o em um porão antes de fugir.</li>
                <li style={{ marginBottom: '12px' }}><strong>O Beijo do Fungo:</strong> Na adaptação em série de 2023, sua morte foi alterada para demonstrar a conexão do fungo Cordyceps. Em vez de ser baleada pela FEDRA como no jogo, ela é cercada por uma horda e recebe um perturbador "beijo da morte" de um infectado antes de conseguir explodir o Capitólio com um isqueiro.</li>
                <li><strong>O Motor da Jornada:</strong> Embora apareça apenas no início, Tess é o verdadeiro catalisador de toda a franquia. É o último pedido dela que força Joel a criar um laço com Ellie, transformando o contrabandista amargurado no pai protetor que vemos no restante do jogo.</li>
              </ul>
            </div>
          </div>

          {/* ================= TOMMY ================= */}
          <div className="article-body" style={{ marginTop: '80px' }}>
            <h2 className="stage-title">Tommy Miller <span style={{ fontSize: '1.1rem', color: '#888', fontWeight: 'normal' }}>(interpretado por Jeffrey Pierce)</span></h2>

            <div className="article-hero-img">
              <img src="/imagens/tommy.artigo.png" alt="Tommy Miller" />
            </div>

            <blockquote className="quote-box">
              <p className="quote-text">“Ela nos deu uma pista, Ellie. É mais do que a gente conseguiu em mais de um ano. (...) E você vai deixar ela ir? (...) Que piada”</p>
              <span className="quote-author">— Tommy Miller</span>
            </blockquote>

            <p>
              <strong>Tommy Miller</strong> é o irmão mais novo de Joel e ex-membro dos Vaga-Lumes. Ao contrário do cinismo de Joel, Tommy sempre buscou um propósito maior e ajudou a fundar e construir uma comunidade próspera e segura em Jackson, Wyoming.
            </p>
          </div>

        </article>
      </main>

      <Footer />
    </>
  );
}

export default Personagens;
