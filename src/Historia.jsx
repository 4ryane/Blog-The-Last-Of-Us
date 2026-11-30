import { useState } from 'react';
import Header from './Componentes/Header.jsx';
import Footer from './Componentes/Footer.jsx';

function Historia() {
  // Configuração do Carrossel 1 (Parte I)
  const [slideAtual, setSlideAtual] = useState(0);
  // Imagens atualizadas com os nomes exatos da sua pasta
  const imagensCarrossel = [
    "/imagens/tloupI.png",
    "/imagens/tloupI (2).png",
    "/imagens/tloupI (3).png",
    "/imagens/tloupI (4).png",
    "/imagens/tloupI (5).png"

  ];

  const proximoSlide = () => {
    setSlideAtual(slideAtual === imagensCarrossel.length - 1 ? 0 : slideAtual + 1);
  };

  const slideAnterior = () => {
    setSlideAtual(slideAtual === 0 ? imagensCarrossel.length - 1 : slideAtual - 1);
  };

  const irParaSlide = (index) => {
    setSlideAtual(index);
  };

  // Configuração do Carrossel 2 (Parte II)
  const [slideAtual2, setSlideAtual2] = useState(0);
  // Imagens atualizadas com os nomes exatos da sua pasta
  const imagensCarrossel2 = [
  "/imagens/tloupII (2).jpg",
  "/imagens/tloupII.jpg",
  "/imagens/tloupII.webp",
  "/imagens/tloupII (2).webp",
  "/imagens/tloupII (3).webp",
  "/imagens/tloupII (4).webp"
];

  const proximoSlide2 = () => {
    setSlideAtual2(slideAtual2 === imagensCarrossel2.length - 1 ? 0 : slideAtual2 + 1);
  };

  const slideAnterior2 = () => {
    setSlideAtual2(slideAtual2 === 0 ? imagensCarrossel2.length - 1 : slideAtual2 - 1);
  };

  const irParaSlide2 = (index) => {
    setSlideAtual2(index);
  };

  return (
    <>
      <Header />

      <main>
        {/* ================= HERO SECTION ANIMADA ================= */}
        <section 
          className="hero" 
          style={{ 
            position: 'relative',
            minHeight: '80vh', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            textAlign: 'center',
            borderBottom: '1px solid #222',
            overflow: 'hidden'
          }}
        >
          <div 
            className="animated-bg"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundImage: 'url("/imagens/joel.artigo.png")',
              backgroundSize: 'cover',
              backgroundPosition: 'top center',
              zIndex: 0
            }}
          ></div>

          <div 
            className="hero-shade" 
            style={{ 
              position: 'absolute', 
              top: 0, 
              left: 0, 
              width: '100%', 
              height: '100%', 
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, #000000 100%)', 
              zIndex: 1 
            }}
          ></div>

          <div style={{ position: 'relative', zIndex: 2, padding: '0 20px' }}>
            <h1 style={{ 
              fontSize: '3rem', 
              color: '#fff', 
              textTransform: 'uppercase', 
              letterSpacing: '4px',
              marginBottom: '20px'
            }}>
              A Saga Completa
            </h1>
            <p style={{ 
              fontSize: '1.2rem', 
              color: '#aaa', 
              maxWidth: '800px', 
              margin: '0 auto',
              lineHeight: '1.6'
            }}>
              O mundo que conhecíamos não existe mais. Entenda o colapso da civilização e a jornada de sacrifício, amor e vingança.
            </p>
          </div>
        </section>

        {/* ================= CONTEÚDO DA HISTÓRIA ================= */}
        <article className="container article-content" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
          
          <div className="section-header" style={{ marginBottom: '40px' }}>
            <h2 className="stage-title" style={{ fontSize: '2.5rem', color: '#fff', borderBottom: '2px solid #333', paddingBottom: '15px' }}>
              THE LAST OF US I
            </h2>
          </div>

          <div className="article-body" style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#ccc' }}>
            <p>
              A história de The Last of Us começa na noite de 26 de setembro de 2013, em Austin, Texas. Sarah Miller, uma garota de doze anos, espera até tarde para presentear seu pai, Joel, um carpinteiro que trabalha duro e a cria como pai solo, com um relógio de pulso pelo seu aniversário. Horas depois, a calmaria da madrugada é estilhaçada quando o mundo entra em colapso completo: o fungo parasita Cordyceps sofreu uma mutação súbita e começou a infectar humanos, transformando-os em criaturas monstruosas, velozes e canibais. Tentando escapar do pânico generalizado que toma conta das ruas e das estradas congestionadas, Joel, Sarah e o irmão de Joel, Tommy, pegam um carro e fogem em direção à rodovia. A fuga é interrompida por um grave acidente que destrói o veículo e fratura severamente a perna de Sarah. Sem alternativas, Joel a carrega nos braços em meio ao caos de explosões, carros em chamas e hordas de infectados correndo pela escuridão. Ao alcançarem os limites da cidade, eles são encurralados por um soldado militar que recebe ordens diretas e implacáveis pelo rádio para eliminar qualquer civil e conter a contaminação. O soldado abre fogo; Tommy surge no último segundo e mata o militar, mas os disparos já haviam atingido Sarah. A menina morre agonizando nos braços de Joel, deixando o pai completamente devastado e psicologicamente quebrado no marco zero do fim do mundo.
            </p>
            <p>
              Vinte anos se passam e a civilização humana foi totalmente reduzida a ruínas opressivas tomadas pela vegetação e pela miséria. Os sobreviventes agora vivem espremidos em Zonas de Quarentena (ZQ) brutais e racionadas, controladas com mão de ferro pela milícia militar da FEDRA, onde qualquer infração é punida com execução. Em Boston, no ano de 2033, Joel se transformou em um homem endurecido, cínico, amargurado e amplamente temido, sobrevivendo como um contrabandista implacável no mercado negro da Área 4. Ele opera ao lado de sua parceira e mente tática, Tess, com quem compartilha uma relação de profunda lealdade mútua e sentimentos românticos nunca verbalizados. A rotina mecânica da dupla é abalada quando eles saem à caça de Robert, um gângster local que roubou um valioso carregamento de armas pertencente a eles. Após encurralarem e executarem Robert, Tess e Joel descobrem que ele vendeu as armas para os Vagalumes — um grupo paramilitar rebelde que luta uma guerra civil sangrenta contra a ditadura da FEDRA. Ferida e sem recursos após um confronto militar, Marlene, a líder dos Vagalumes, faz uma proposta desesperada: ela devolverá o armamento roubado e dará um bônus generoso se Tess e Joel aceitarem contrabandear uma jovem órfã de 14 anos chamada Ellie para fora da zona militarizada, entregando-a a uma equipe de Vagalumes que aguarda no Congresso de Boston.
            </p>
            <p>
              A fuga inicial pelas patrulhas e cercas elétricas da periferia de Boston se transforma em um pesadelo quando o trio é interceptado por soldados da FEDRA. Ao serem submetidos a um teste rápido de infecção por um scanner militar, o aparelho acusa positivo para Ellie. Em pânico e para salvar a própria pele, Ellie ataca o soldado e Joel o espanca até a morte. É nesse momento de extrema tensão que a garota revela uma cicatriz de mordida de três semanas em seu braço e prova ser milagrosamente imune ao fungo, já que qualquer humano normal se transformaria em menos de dois dias. Enquanto Joel reage com total ceticismo, encarando a garota como uma mentira perigosa que vai custar a vida deles, Tess enxerga em Ellie a última faísca de esperança e redenção para a humanidade e para o próprio passado violento que eles carregam. Decidida a cumprir o acordo, Tess convence Joel a avançar pelo coração de uma Boston devastada e inundada, enfrentando cenários aterrorizantes como um museu desmoronado infestado por Estaladores — infectados cegos que se guiam pelo som através de ecolocalização. Eles finalmente alcançam o majestoso Capitólio de Boston, mas o cenário é de desespero absoluto: o comitê de Vagalumes que deveria recebê-los foi totalmente chacinado pelos militares.
            </p>
            <p>
              Com o prédio cercado pelas forças da FEDRA que avançam rapidamente, Joel exige que eles voltem imediatamente para a Zona de Quarentena, mas Tess entra em um estado de negação febril e revela seu maior segredo: ela havia sido mordida por um infectado horas antes, durante o confronto no museu. Mostrando a ferida já inflamada e purulenta em seu pescoço, Tess a compara com a mordida perfeitamente cicatrizada de Ellie, provando que a imunidade da garota é real. Sabendo que seu tempo acabou e que sua transformação é inevitável, Tess implora, em suas últimas palavras, para que Joel termine a missão e leve Ellie até seu irmão Tommy, um ex-Vagalume que conhece os laboratórios do grupo no oeste. Tess decide ficar para trás com um rifle e se sacrifica em um tiroteio desesperado, matando soldados e atrasando as tropas para garantir que Joel e Ellie possam escapar pelos fundos do Congresso.
            </p>
            <p>
              Devastado pela perda de sua parceira, Joel se vê forçado a assumir a guarda de Ellie. Para conseguir um veículo e cruzar o continente americano, ele decide buscar a ajuda de Bill, um sobrevivente paranoico e instável que transformou a cidade isolada de Lincoln em uma fortaleza repleta de armadilhas explosivas e fios de tropeço. A dinâmica entre Joel e Ellie é inicialmente fria e repleta de barreiras emocionais, exacerbada pelo gênio forte, rebelde e curioso da garota, que nunca conheceu o mundo exterior. Após explorarem a cidade fantasma, enfrentarem hordas implacáveis de monstros dentro de uma escola abandonada e derrubarem um enorme Verme no ginásio, o trio consegue recuperar uma bateria automotiva e consertar um carro pickup. A viagem rumo ao oeste, no entanto, é interrompida abruptamente ao chegarem a Pittsburgh, onde a estrada está bloqueada. Ao tentarem desviar por dentro da cidade, o veículo é destruído em uma emboscada violenta armada por Caçadores — bandidos locais que assassinam civis para saquear seus pertences.
            </p>
            <p>
              Sem transporte e caçados ativamente por uma facção impiedosa que controla as ruas com um veículo blindado de metralhadora pesada, Joel e Ellie tentam cruzar as ruínas urbanas a pé. Durante a fuga desesperada pelos prédios, eles conhecem dois irmãos sobreviventes que também tentam escapar da cidade: Henry e o pequeno Sam. Unindo forças, o quarteto planeja uma rota de fuga complexa que os leva pelos túneis escuros dos esgotos e por um bairro residencial suburbano infestado de infectados. Após escaparem por pouco de um atirador de elite dos Caçadores que os encurrala em uma rua e de uma horda massiva de monstros que emerge do subsolo, eles conseguem alcançar a segurança de uma torre de rádio abandonada do outro lado do rio. No entanto, a tragédia atinge o grupo na manhã seguinte: Sam havia sido arranhado por um infectado durante a fuga e escondeu o ferimento. Quando Ellie vai acordá-lo, o menino já se transformou em um monstro e a ataca em seu leito de dormir. Em meio ao choque e ao desespero, Henry impede Joel de intervir e, em um ato de puro instinto e dor, atira no próprio irmão caçula para salvar Ellie; consumido pela culpa imediata e pelo colapso mental de ter matado o irmão que prometeu proteger, Henry comete suicídio com um tiro na cabeça diante dos olhos horrorizados de Joel e Ellie, que são forçados a enterrá-los e seguir viagem em silêncio.
            </p>
            <p>
              Meses se passam e o outono colore as paisagens de Wyoming. Joel e Ellie finalmente alcançam uma usina hidrelétrica nos arredores de Jackson, onde Tommy está ajudando a liderar e reconstruir uma comunidade próspera, segura e autossuficiente ao lado de sua esposa, Maria. O reencontro entre os irmãos é caloroso, mas Joel é assombrado pelo medo paralisante de falhar novamente como pai e perder Ellie da mesma forma que perdeu Sarah vinte anos antes. Sentindo que não tem mais forças psicológicas para protegê-la, Joel tenta transferir a responsabilidade da missão para Tommy, pedindo ao irmão que leve a garota até os Vagalumes. Ao descobrir o plano, Ellie sente-se profundamente rejeitada, abandonada e traída pelo homem em quem aprendeu a confiar. Ela rouba um cavalo da usina e foge em direção à floresta, sendo encurralada em uma cabana de fazenda abandonada. Quando Joel e Tommy a encontram, Ellie confronta Joel em uma discussão visceral e dolorosa sobre dor, perda e família, deixando claro que ela não é Sarah e que todos que ela já amou morreram ou a deixaram, exceto ele. Tocada pela vulnerabilidade e pela coragem da menina, a muralha emocional que Joel construiu por duas décadas finalmente cede; ele muda de ideia e decide que continuará a jornada ao lado dela até o fim. Tommy os direciona para a Universidade de Eastern Colorado, onde os Vagalumes supostamente montaram uma base de pesquisas científicas. Ao chegarem ao vasto campus universitário a cavalo, eles encontram apenas salas vazias cheias de macacos de laboratório e registros de áudio que revelam que os médicos abandonaram o local às pressas e se mudaram para o Hospital Saint Mary's em Salt Lake City. Antes que possam deixar o campus, eles são emboscados por um grupo de saqueadores locais; durante o combate brutal corpo a corpo, Joel é empurrado de uma sacada alta e acaba caindo sobre uma barra de ferro exposta, que empala seu estômago. Ellie luta ferozmente para defendê-lo, atira nos perseguidores e consegue arrastar um Joel ensanguentado e semi-inconsciente para o cavalo, escapando sob fogo inimigo.
            </p>
            <p>
              O inverno chega trazendo uma neve implacável e congelante nas montanhas do Colorado. Joel permanece de cama em um porão de uma cabana isolada, oscilando entre a vida e a morte devido a uma infecção generalizada provocada pelo ferimento no abdômen. Toda a dinâmica se inverte e Ellie assume o papel de protetora, caçando animais na floresta e cuidando de Joel com recursos escassos. Ao abater um cervo na neve, ela cruza o caminho de David e James, dois sobreviventes que afirmam fazer parte de uma comunidade próxima operando em Silver Lake. Precisando desesperadamente de remédios, Ellie faz um acordo e troca a carne do cervo por penicilina. Enquanto James vai buscar os medicamentos, David e Ellie são cercados por uma horda de infectados dentro de uma fábrica abandonada, sendo forçados a lutar lado a lado para sobreviver. Após repelirem as criaturas, David entrega a penicilina a Ellie, mas revela uma verdade terrível: os homens que Joel e Ellie mataram na universidade faziam parte do seu grupo, e seus homens estão sedentos por sangue. Ellie foge a cavalo para aplicar o remédio em Joel, mas na manhã seguinte, os capangas de David localizam o esconderijo. Para desviar a atenção do local onde Joel está vulnerável, Ellie foge pelo bosque, mas é derrubada e capturada por David. Ela acorda trancada em uma gaiola de ferro em um açougue e descobre o segredo macabro daquela comunidade: David lidera uma seita de sobreviventes canibais que se alimentam de carne humana para passar pelo inverno. David tenta manipulá-la e convencê-la a se juntar a ele por admirar sua força, mas Ellie quebra os dedos dele através das grades e se recusa a ceder.
            </p>
            <p>
              Enquanto isso, a penicilina faz efeito e Joel desperta da febre alta. Percebendo que Ellie sumiu e encontrando pegadas de cavalos inimigos ao redor da cabana, ele avança pela nevasca impulsionado pelo puro instinto paternal. Joel captura e tortura friamente dois capangas de David, usando métodos cruéis para arrancar no mapa a localização exata do vilarejo canibal. Em Silver Lake, Ellie consegue escapar de sua cela matando James, mas fica encurralada dentro de um restaurante local enquanto o vilarejo é tomado por um incêndio. David a caça nos corredores escuros e enfumaçados, tentando assassiná-la. Após um confronto tenso de gato e rato, David a derruba no chão e tenta sufocá-la, mas Ellie alcança um facão caído no chão e o mata, desferindo golpes repetidos e violentos no rosto do homem em um surto de puro pânico, trauma e desespero. Joel invade o restaurante em chamas no exato momento do colapso psicológico de Ellie; ele a afasta do corpo, puxa-a para um abraço protetor e reconfortante, sussurrando palavras de carinho e chamando-a pelo apelido de "baby girl" — o mesmo que usava com sua falha filha Sarah —, selando definitivamente o laço inquebrável de pai e filha entre os dois.
            </p>
            <p>
              Na primavera de 2034, as marcas físicas e psicológicas da jornada são evidentes. Ellie está silenciosa, distante e visivelmente traumatizada pelos horrores que viveu no inverno, enquanto Joel está mais aberto, falante e protetor, tentando animá-la. Eles finalmente chegam às ruínas de Salt Lake City, Utah. Antes de entrarem no território hospitalar, eles vivenciam um momento de pura poesia e calmaria ao encontrarem uma manada de girafas que escapou de um zoológico local e agora pasta livremente entre os prédios abandonados, lembrando-os da beleza que ainda resta no mundo. Ao tentarem cruzar um túnel de metrô inundado e bloqueado por destroços para alcançar o hospital, a estrutura desmorona e Ellie, que não sabe nadar, é arrastada por uma correnteza violenta e afunda. Joel mergulha, resgata seu corpo inconsciente da água e tenta reanimá-la desesperadamente com massagem cardíaca na margem do rio. Antes que ele possa salvá-la, uma patrulha armada dos Vagalumes surge da floresta e, sem entender a situação, nocauteia Joel com uma coronhada na cabeça.
            </p>
            <p>
              Joel acorda em uma sala de hospital esterilizada, algemado a um leito e desarmado. Ele é recebido por Marlene, que explica que Ellie está viva e segura, mas que já foi levada para a sala de cirurgia. Marlene revela a verdade científica por trás da imunidade da garota: os exames médicos mostraram que o fungo Cordyceps no cérebro de Ellie sofreu uma mutação benigna desde o dia em que ela nasceu, agindo como uma barreira que impede que novas infecções a dominem. No entanto, para isolar essa mutação e conseguir sintetizar uma vacina que possa salvar o resto da humanidade, os cirurgiões precisam remover o fungo diretamente de sua cabeça — uma operação cirúrgica fatal que removerá seu cérebro e tirará a vida de Ellie inevitavelmente. Marlene afirma que a decisão é dolorosa, mas necessária para o bem maior do mundo.
            </p>
            <p>
              Recusando-se terminantemente a passar pela dor de perder outra filha e permitindo que o mundo seja salvo às custas da vida da pessoa que ele aprendeu a amar, Joel se liberta das algemas, desarma o guarda e chacinou a segurança dos Vagalumes. Ele inicia uma invasão violenta e impiedosa pelo Hospital Saint Mary's, eliminando dezenas de soldados fortemente armados no que se transforma em um massacre unilateral motivado pelo amor paternal egoísta. Joel chuta a porta da sala de cirurgia e encontra Ellie sedada na maca. O cirurgião-chefe se recusa a deixar Joel levá-la e pega um bisturi para se defender; sem hesitar, Joel atira na cabeça do médico e rende as enfermeiras assustadas. Ele corta os tubos, pega Ellie inconsciente nos braços e corre em direção ao elevador sob os alarmes do hospital. Ao chegar ao estacionamento subterrâneo, ele é confrontado por Marlene, que aponta uma arma e implora para que ele pense na humanidade e no que a própria Ellie iria querer se estivesse acordada. Joel finge hesitar, mas dá um passo à frente e atira no peito de Marlene. Enquanto ela sangra no chão implorando por sua vida, Joel a executa com um tiro na cabeça à queima-roupa para garantir que ninguém jamais persiga a garota.
            </p>
            <p>
              Ellie desperta horas depois no banco de trás de um carro sedan que Joel roubou, ainda vestindo as roupas cirúrgicas do hospital enquanto eles pegam a estrada de volta para Wyoming. Confusa e sentindo os efeitos da anestesia, ela pergunta o que aconteceu e por que eles estão indo embora. Olhando pelo espelho retrovisor, Joel mente sistematicamente para ela: ele afirma que os Vagalumes já haviam encontrado dezenas de outras pessoas imunes ao redor do país, mas que todas as tentativas de extrair uma cura falharam miseravelmente e os cientistas decidiram desistir completamente de procurar uma vacina. Ellie vira o rosto para a janela, digerindo a informação em silêncio. Na cena final do jogo, o carro quebra perto dos limites da comunidade de Jackson e eles continuam a caminhada a pé pelas montanhas. Ellie para Joel na trilha e desabafa sobre o peso que carrega, revelando a culpa de sobrevivente que sente por estar viva enquanto sua namorada Riley, Tess, Sam e tantos outros morreram devido à infecção. Ela olha fixamente nos olhos de Joel e exige que ele jure, por tudo o que é mais sagrado, que tudo o que ele disse sobre os Vagalumes e o hospital era a mais pura verdade. Joel sustenta o olhar sem piscar e responde firmemente: "Eu juro". Ellie o encara com um olhar melancólico, repleto de dúvidas silenciosas e resignação, antes de dar um leve aceno de cabeça e dizer apenas: "Ok". A tela corta imediatamente para os créditos, encerrando a jornada com uma promessa baseada em uma mentira que redefinirá o destino deles para sempre.
            </p>
          </div>

          {/* ================= CARROSSEL 1 ================= */}
          <div className="carousel-wrapper">
            <button className="carousel-btn prev" onClick={slideAnterior}>
              &#10094;
            </button>
            
            <div className="carousel-track-container">
              <div 
                className="carousel-track" 
                style={{ transform: `translateX(-${slideAtual * 100}%)` }}
              >
                {imagensCarrossel.map((imgSrc, index) => (
                  <div className="carousel-slide" key={index}>
                    <img src={imgSrc} alt={`Cena da Parte I ${index + 1}`} />
                  </div>
                ))}
              </div>
            </div>

            <button className="carousel-btn next" onClick={proximoSlide}>
              &#10095;
            </button>

            <div className="carousel-nav">
              {imagensCarrossel.map((_, index) => (
                <button 
                  key={index}
                  className={`carousel-dot ${slideAtual === index ? 'active' : ''}`}
                  onClick={() => irParaSlide(index)}
                  aria-label={`Ir para a imagem ${index + 1}`}
                ></button>
              ))}
            </div>
          </div>
          {/* ================= FIM DO CARROSSEL 1 ================= */}

          {/* ================= CONTEÚDO DA HISTÓRIA: PARTE 2 ================= */}
          <div className="section-header" style={{ marginTop: '80px', marginBottom: '40px' }}>
            <h2 className="stage-title" style={{ fontSize: '2.5rem', color: '#fff', borderBottom: '2px solid #333', paddingBottom: '15px' }}>
              THE LAST OF US II (Parte 2)
            </h2>
          </div>

          <div className="article-body" style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#ccc' }}>
            <p>
              A história de The Last of Us Part II se passa quatro anos após os eventos do primeiro jogo, encontrando Joel e Ellie estabelecidos na próspera e protegida comunidade de Jackson, Wyoming. Apesar da segurança e de uma rotina quase normal que envolve patrulhas contra infectados e momentos de lazer, a relação entre os dois está profundamente estremecida e distante. Ellie descobriu a verdade sobre o massacre que Joel realizou no hospital dos Vagalumes em Salt Lake City e não consegue perdoá-lo por ter tirado dela a chance de dar um significado à sua imunidade. Enquanto tenta lidar com essa barreira emocional, Ellie constrói novos laços em Jackson, enquanto Joel tenta silenciosamente reconquistar o afeto da filha adotiva.
            </p>
            <p>
              Paralelamente, um grupo de sobreviventes fortemente armados e com treinamento militar viaja de Seattle até os arredores gelados de Jackson. Esse grupo faz parte da Frente de Libertação de Seattle (WLF), uma milícia brutal que domina a costa noroeste. Entre eles está Abby Anderson, uma jovem tomada por uma obsessão que já dura anos: encontrar e assassinar o homem que destruiu sua vida no hospital de Salt Lake City. Durante uma nevasca intensa na periferia de Jackson, uma horda massiva de infectados encurrala Abby na floresta. Por ironia do destino, ela é resgatada por Joel e Tommy, que faziam uma patrulha de rotina na região. Sem saber quem são os desconhecidos, Joel e Tommy ajudam Abby a escapar e aceitam se abrigar junto com o grupo dela em uma mansão abandonada nas proximidades. Ao entrarem na casa e revelarem seus nomes verdadeiros, a atmosfera muda instantaneamente. O grupo fecha as saídas e Abby atira na perna de Joel com uma espingarda, iniciando uma sessão de tortura violenta com um taco de golfe.
            </p>
            <p>
              Sentindo a demora da patrulha, Ellie e Dina saem à procura de Joel. Seguindo os rastros na neve, Ellie invade a mansão sozinha, mas é imediatamente imobilizada e jogada no chão pelos soldados da WLF. Implorando em prantos pela vida de seu pai adotivo, Ellie é forçada a assistir Abby desferir o golpe final e fatal na cabeça de Joel. O grupo de Seattle poupa a vida de Ellie e Tommy, deixando-os inconscientes no chão antes de fugir da cidade. O trauma e o choque da execução brutal desencadeiam em Ellie um estado severo de estresse pós-traumático, lapsos de pânico e um luto sufocado pela culpa de nunca ter feito as pazes com Joel antes de sua morte. Consumida por uma sede implacável e cega de vingança, Ellie decide abandonar a segurança de Jackson e viajar até Seattle para caçar e matar cada um dos responsáveis pelo assassinato. Dina, recusando-se a deixá-la sozinha em uma missão suicida, decide acompanhá-la na jornada.
            </p>
            <p>
              Ao chegarem a Seattle, as duas encontram uma cidade devastada por inundações, vegetação densa e dividida por uma guerra civil sangrenta entre a WLF e os Serafitas (ou "Cicatrizes"), um culto religioso fanático e primitivo que rejeita a tecnologia e usa táticas de guerrilha na floresta. Durante os três dias em que Ellie vasculha as ruínas fortificadas da cidade, a busca por respostas se transforma em uma descida acelerada a um abismo de violência e desumanização. Ellie descobre que Dina está grávida de Jesse, o que adiciona uma camada de vulnerabilidade extrema ao grupo, forçando Dina a ficar refugiada em um teatro abandonado enquanto Ellie avança sozinha pelas linhas inimigas. Determinada a alcançar Abby, Ellie tortura e executa friamente vários membros do grupo de Salt Lake City, incluindo a jovem Nora em um porão infestado de esporos e o casal Owen e Mel em um aquário abandonado, descobrindo tarde demais que Mel estava grávida. Cada assassinato corrói um pedaço da sanidade e da humanidade de Ellie, afastando-a cada vez mais da pessoa que ela costumava ser.
            </p>
            <p>
              A narrativa então sofre uma reviravolta radical e o ponto de vista da história é transferido inteiramente para Abby, voltando no tempo para cobrir os mesmos três dias em Seattle sob a perspectiva da antagonista. É revelado que o cirurgião-chefe que Joel matou no primeiro jogo para salvar Ellie era o Dr. Jerry Anderson, o pai carinhoso e idealista de Abby. O assassinato de Joel não trouxe a paz que Abby esperava; em vez disso, ela continuou presa em pesadelos e no vazio existencial do luto. Sua vida começa a mudar quando, ao ser capturada pelos Serafitas na floresta, ela é salva por dois irmãos desertores do culto: Yara e Lev. Movida por um desejo genuíno de redenção e cansaço da guerra sem fim da WLF, Abby decide proteger as duas crianças da seita e de sua própria milícia. Ao longo dos dias, ela cria um vínculo quase maternal com Lev, arriscando a própria vida para buscar suprimentos médicos em um hospital infestado para salvar Yara. Ao retornar ao aquário e encontrar seus amigos Owen e Mel chacinados por Ellie, o ciclo de ódio é reativado. Guiada por Lev, Abby rastreia o esconderijo de Ellie até o teatro de Seattle, matando Jesse e deixando Tommy gravemente ferido no processo. Um confronto físico brutal e desesperado ocorre entre Abby e Ellie nos bastidores do teatro, culminando com Abby imobilizando Ellie e Dina no chão. No entanto, prestes a degolar Dina, Abby escuta os apelos de Lev e decide quebrar o ciclo de violência pela primeira vez, poupando a vida de Ellie e ordenando que elas nunca mais cruzem o seu caminho.
            </p>
            <p>
              Meses depois, a história avança para um cenário de aparente calmaria. Ellie e Dina vivem juntas em uma fazenda isolada no interior, cuidando do pequeno JJ, o bebê de Dina. Apesar do cenário idílico e do amor de sua nova família, as cicatrizes psicológicas de Ellie continuam abertas; ela sofre de flashbacks paralisantes e visões do corpo ensanguentado de Joel que a impedem de comer e dormir. A ilusão de paz é desfeita quando Tommy, sobrevivente do ataque em Seattle mas agora com sequelas físicas e amargurado, aparece na fazenda com uma nova pista: Abby foi avistada na ensolarada Santa Barbara, Califórnia, supostamente procurando pelos remanescentes dos Vagalumes. Dina implora para que Ellie fique, argumentando que ela tem tudo o que precisa na fazenda, mas Ellie, sentindo que sua mente vai colapsar se não resolver o passado, arruma suas mochilas na calada da noite e parte, abandonando a família em busca de um desfecho definitivo.
            </p>
            <p>
              Em Santa Barbara, o cenário é desértico e violento, dominado pelos "Cascavéis", uma facção cruel de traficantes de escravos humanos que capturou Abby e Lev semanas antes. Ellie infiltra-se na base costeira do grupo, chacinou os guardas e liberta os prisioneiros, descobrindo que Abby foi condenada à morte por tentar fugir e deixada amarrada a pilares de madeira na praia sob o sol implacável. Ao encontrar Abby, Ellie depara-se com uma mulher completamente transformada: magra, fraca, com os cabelos cortados e desprovida de qualquer agressividade, preocupada apenas em desamarrar o jovem Lev e levá-lo para um barco próximo. Ellie inicialmente a ajuda a caminhar até a margem, mas ao colocar as mochilas no barco, um flash de memória da imagem de Joel agonizando invade sua mente. Tomada por uma necessidade desesperada de calar a dor, Ellie aponta a faca para Lev e força Abby a aceitar um confronto final corpo a corpo na água rasa da praia.
            </p>
            <p>
              A luta que se segue é agonizante, desprovida de qualquer heroísmo, mostrando duas mulheres exaustas e feridas lutando pela sobrevivência mútua na lama. Abby consegue morder e arrancar dois dedos da mão esquerda de Ellie, mas Ellie ganha a vantagem e consegue prender Abby debaixo d'água, sufocando-a até a beira da morte. No exato segundo em que Abby está prestes a apagar, a mente de Ellie é invadida por uma memória diferente: não o rosto ensanguentado de Joel, mas uma lembrança pacífica dele sentado na varanda com seu violão na última noite em que conversaram. Percebendo que matar Abby não vai trazer Joel de volta, não vai curar seu trauma e que a violência tirou tudo o que ela tinha, Ellie solta o pescoço de Abby e chora na água, ordenando em voz baixa que ela pegue o barco e vá embora com Lev. Abby parte na neblina, deixando Ellie sozinha na praia vazia.
            </p>
            <p>
              Na cena final do jogo, Ellie retorna à fazenda em Wyoming. O local está completamente abandonado e desprovido de móveis; Dina cumpriu sua promessa e foi embora com o bebê, deixando para trás apenas o quarto de Ellie intocado com seus desenhos e o violão que Joel lhe deu de presente. Ellie senta-se na janela e tenta tocar a música que Joel lhe ensinou, mas devido aos dedos decepados por Abby, ela não consegue mais executar os acordes corretamente, simbolizando que sua busca por vingança custou a última conexão física e artística que ela mantinha com seu pai adotivo. A narrativa corta para o último flashback de Ellie, revelando a conversa na varanda na noite anterior à morte de Joel, onde ela expressou toda a sua mágoa pelo que ele fez no hospital, mas afirmou que gostaria de tentar perdoá-lo. Joel, com lágrimas nos olhos, respondeu que se Deus lhe desse uma segunda chance, ele faria tudo exatamente igual. De volta ao presente, Ellie apoia o violão contra a parede da sala, caminha para fora da casa vazia e segue em direção ao horizonte, deixando o instrumento e o peso do passado para trás, pronta para finalmente iniciar seu processo de cura.
            </p>
          </div>

          {/* ================= CARROSSEL 2 ================= */}
          <div className="carousel-wrapper">
            <button className="carousel-btn prev" onClick={slideAnterior2}>
              &#10094;
            </button>
            
            <div className="carousel-track-container">
              <div 
                className="carousel-track" 
                style={{ transform: `translateX(-${slideAtual2 * 100}%)` }}
              >
                {imagensCarrossel2.map((imgSrc, index) => (
                  <div className="carousel-slide" key={index}>
                    <img src={imgSrc} alt={`Cena da Parte II ${index + 1}`} />
                  </div>
                ))}
              </div>
            </div>

            <button className="carousel-btn next" onClick={proximoSlide2}>
              &#10095;
            </button>

            <div className="carousel-nav">
              {imagensCarrossel2.map((_, index) => (
                <button 
                  key={index}
                  className={`carousel-dot ${slideAtual2 === index ? 'active' : ''}`}
                  onClick={() => irParaSlide2(index)}
                  aria-label={`Ir para a imagem ${index + 1}`}
                ></button>
              ))}
            </div>
          </div>
          {/* ================= FIM DO CARROSSEL 2 ================= */}

        </article>
      </main>

      <Footer />
    </>
  );
}

export default Historia;