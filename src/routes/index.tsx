import { createFileRoute } from "@tanstack/react-router";
import { useEffect, type CSSProperties } from "react";

import logo from "@/assets/logo.png.asset.json";
import heroVideo from "@/assets/video-hero.mp4.asset.json";
import heroPoster from "@/assets/video-hero-capa.jpg.asset.json";
import chamadaVideo from "@/assets/chamada-topo.mp4.asset.json";
import chamadaPoster from "@/assets/chamada-topo-capa.jpg.asset.json";
import meioVideo from "@/assets/apresentacao.mp4.asset.json";
import meioPoster from "@/assets/apresentacao-capa.jpg.asset.json";
import fundadorVideo from "@/assets/fundador-historia.mp4.asset.json";
import fundadorPoster from "@/assets/fundador-historia-capa.jpg.asset.json";
import anuncio from "@/assets/anuncio.jpg.asset.json";
import jumperLogo from "@/assets/jumper-novo.png.asset.json";
import { FaqSection } from "@/components/faq-section";
import { CheckoutLink } from "@/components/landing/checkout-link";
import { CookieConsent, COOKIE_PREFERENCES_EVENT } from "@/components/landing/cookie-consent";
import { SiteHeader } from "@/components/landing/site-header";
import { TicketRail } from "@/components/landing/ticket-rail";
import { VideoFrame } from "@/components/landing/video-frame";
import { offer } from "@/config/offer";
import { learningPlan } from "@/config/learning-plan";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Método Pizza e Renda — Seu delivery de pizza na cozinha de casa" },
      { name: "description", content: "Aprenda a fazer, precificar e vender pizza na cozinha de casa, mesmo do zero e sem largar o emprego. Acompanhamento pelo WhatsApp e garantia de 7 dias." },
      { property: "og:title", content: "Método Pizza e Renda — Seu delivery de pizza na cozinha de casa" },
      { property: "og:description", content: "Do zero às primeiras vendas, no seu ritmo e sem largar o emprego." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const modules = [
  ["Utensílios", "O que você realmente precisa ter na cozinha para começar, e o que pode deixar para depois?"],
  ["Primeira compra", "Quanto comprar de ingredientes e embalagens para o volume de pizzas que você pretende produzir?"],
  ["Preparar a massa", "O que acontece entre misturar os ingredientes e abrir a massa? O papel da sova, da fermentação e do porcionamento."],
  ["Processar insumos", "O que deixar pronto antes do pedido chegar? Como organizar molhos, queijos e recheios em porções."],
  ["Rechear e assar", "Como distribuir o recheio e reconhecer o ponto da massa antes de finalizar a pizza para entrega?"],
  ["Cardápio com 18 sabores", "Como combinar os 18 sabores em um cardápio que facilite a escolha de quem vai pedir?"],
  ["Planilha de precificação", "Seu preço cobre mais do que os ingredientes? Onde entram embalagem, taxas e a margem que você deseja."],
  ["Ficha técnica", "Quanto custa cada receita de verdade? O que registrar para acompanhar quantidades, rendimento e custo."],
  ["Loja no iFood e na 99Food", "O que preparar antes de publicar sua loja: cadastro, perfil e cardápio, conforme a disponibilidade das plataformas na sua região."],
  ["Tráfego pago", "Como colocar seu cardápio na frente de quem mora perto, com anúncios no Instagram e no Facebook para a sua região."],
  ["Acompanhamento pelo WhatsApp", "Travou no preparo ou na divulgação? Um pizzaiolo e um gestor de tráfego profissional tiram suas dúvidas."],
];

const methodSteps = [
  ["Organizar a cozinha", "Escolha os utensílios essenciais e planeje a primeira compra."],
  ["Fazer pizzas na primeira semana", `Seguindo as aulas e praticando, você prepara a massa, recheia e assa suas pizzas já na semana ${learningPlan.preparationWeek}.`],
  ["Calcular custos e preços", "Considere ingredientes, embalagens e taxas para definir o preço de venda."],
  ["Montar o cardápio", "Organize os sabores e prepare sua loja nas plataformas de delivery."],
  ["Buscar as primeiras 20 vendas", `Divulgue seu cardápio para quem mora perto, com a meta de vender suas primeiras ${learningPlan.initialSalesTarget} pizzas.`],
];

const internalDialogue = [
  "O salário já está apertado. Será que terei retorno rápido?",
  "Saio do trabalho cansado. Onde vou encontrar tempo para aprender e produzir?",
  "E se a pizza ficar boa, mas ninguém descobrir que eu estou vendendo?",
];

const objections = [
  ["Meu trabalho toma quase todo o meu tempo. Como vou conseguir?", "Reserve horários que caibam na sua rotina para assistir às aulas e praticar. Na produção, comece com uma quantidade de pedidos que consiga atender, inclusive só nas noites de fim de semana."],
  ["Nunca fiz pizza. Vou conseguir acompanhar?", "Não é preciso ter experiência. Comece pelo básico, pratique uma etapa de cada vez e tire suas dúvidas antes de avançar. Você não precisa acertar tudo na primeira tentativa."],
  ["E se eu não tiver muito dinheiro para montar a operação?", "Antes de comprar, veja o que já tem na cozinha e planeje uma produção pequena. Priorize o necessário para os primeiros pedidos e deixe as melhorias para quando fizerem sentido no seu orçamento."],
  ["Por que comprar se existem receitas grátis na internet?", "Uma receita ajuda no preparo, mas não resolve sozinha quanto cobrar ou como chegar a quem vai comprar. Aqui essas decisões fazem parte do mesmo caminho, com materiais de apoio e pessoas a quem recorrer."],
];

const includedItems = [
  "Aulas: utensílios, compra, massa, insumos, recheio e forno",
  "Cardápio com 18 sabores",
  "Planilha de precificação e ficha técnica",
  "Criação da loja no iFood e na 99Food*",
  "Aulas de anúncios no Instagram e no Facebook",
  "WhatsApp com pizzaiolo e gestor de tráfego",
];

const delay = (milliseconds: number) => ({ "--d": `${milliseconds}ms` }) as CSSProperties;

function Arrow() {
  return <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>;
}

function Kicker({ number, children }: { number: string; children: string }) {
  return <p className="kicker" data-reveal=""><span>{number}</span>{children}</p>;
}

function useLandingInteractions() {
  useEffect(() => {
    document.documentElement.classList.add("js");
    const hero = document.querySelector(".hero");
    const animationFrame = requestAnimationFrame(() => hero?.classList.add("is-in"));
    const revealElements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    let revealObserver: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          revealObserver?.unobserve(entry.target);
        }
      }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
      revealElements.forEach((element) => revealObserver?.observe(element));
    } else {
      revealElements.forEach((element) => element.classList.add("is-in"));
    }

    const timeline = document.querySelector<HTMLElement>("[data-timeline]");
    const timelineItems = Array.from(document.querySelectorAll<HTMLElement>(".tl"));
    const onScroll = () => {
      if (!timeline) return;
      const rect = timeline.getBoundingClientRect();
      const line = window.innerHeight * 0.6;
      const progress = Math.min(1, Math.max(0, (line - rect.top) / Math.max(1, rect.height - 90)));
      timeline.style.setProperty("--p", progress.toFixed(3));
      timelineItems.forEach((item) => item.classList.toggle("is-on", item.getBoundingClientRect().top + 28 < line));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(animationFrame);
      revealObserver?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
}

function Index() {
  useLandingInteractions();
  const priceParts = offer.price.match(/^(.*de) (R\$.*)$/);

  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <SiteHeader />
      <main id="conteudo">
        <section className="hero" id="topo">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow h-in" style={delay(0)}><span className="dot" aria-hidden="true" />Curso online · do zero às primeiras vendas</p>
              <h1 className="display hero-title">
                <span className="ln"><span style={delay(60)}>Seu delivery</span></span>
                <span className="ln"><span style={delay(120)}>de pizza pode</span></span>
                <span className="ln"><span style={delay(180)}>começar na</span></span>
                <span className="ln"><span style={delay(240)}><em>cozinha de casa.</em></span></span>
              </h1>
              <p className="lede h-in" style={delay(340)}>Mesmo do zero e sem largar o emprego. Aprenda a fazer, precificar e divulgar suas pizzas para quem mora perto, com um pizzaiolo e um gestor de tráfego tirando suas dúvidas pelo WhatsApp.</p>
              <div className="actions h-in" style={delay(420)}>
                <CheckoutLink className="btn btn-red">Quero entrar no método<Arrow /></CheckoutLink>
              </div>
              <ul className="hero-facts h-in" style={delay(480)}>
                <li><b>12x</b> de R$ 19,90</li><li><b>7 dias</b> de garantia</li><li><b>11</b> módulos</li>
              </ul>
            </div>
            <div className="hero-media">
              <VideoFrame video={fundadorVideo} poster={fundadorPoster} hero autoPlay label="Vídeo da história do fundador" />
            </div>
          </div>
        </section>

        <section className="section turn" id="virada">
          <div className="wrap turn-grid">
            <div className="turn-copy">
              <Kicker number="01">A virada</Kicker>
              <h2 className="display h2" data-reveal="" style={delay(60)}>Você trabalha o mês inteiro, mas seus sonhos parecem cada vez mais <em>longe?</em></h2>
              <div className="prose" data-reveal="" style={delay(120)}>
                <p>As contas ficam mais caras, o salário aperta e até a aposentadoria vira uma preocupação: será que vai ser suficiente?</p>
                <p className="pullline">Você quer mais opções. Não precisa largar tudo para começar.</p>
                <p>Uma renda extra pode ser o primeiro passo para ter mais escolhas ou construir o seu próprio negócio. A ideia é aproveitar a cozinha que você já tem e começar pequeno, no ritmo da sua rotina e do seu orçamento.</p>
              </div>
            </div>
            <div className="turn-media" data-reveal="" style={delay(100)}>
              <VideoFrame video={heroVideo} poster={heroPoster} label="Preparo de uma pizza: recheio sendo distribuído sobre a massa, 23 segundos" tag="Preparo da pizza" />
            </div>
          </div>
        </section>

        <section className="section market" id="mercado">
          <div className="wrap">
            <div className="market-head">
              <Kicker number="02">O mercado</Kicker>
              <p className="why" data-reveal="" style={delay(40)}><em>E por que pizza?</em> Porque é um mercado bilionário no Brasil e um dos produtos com maior margem de lucro no ramo alimentício.</p>
              <h2 className="display h2" data-reveal="" style={delay(100)}>Neste fim de semana, alguém do seu bairro vai pedir uma pizza. <em>Pode ser a sua.</em></h2>
            </div>
            <div className="stats">
              <article className="stat stat-big" data-reveal="">
                <p className="stat-num">R$ 11<span>bilhões</span></p>
                <p className="stat-txt">movimentados pela categoria pizza no foodservice brasileiro nos 12 meses encerrados em março de 2026.</p>
                <a className="src" href="https://foodbiz.com.br/dados-ifb/dia-da-pizza-consumo-foodservice-dados-crest-ifb/" target="_blank" rel="noopener noreferrer">Instituto Foodservice Brasil, com dados da Circana ↗</a>
              </article>
              <article className="stat" data-reveal="" style={delay(60)}>
                <p className="stat-num">+50<span>milhões</span></p>
                <p className="stat-txt">de pedidos de pizza pelo iFood no primeiro semestre de 2026, cerca de <b>8,3 milhões por mês</b>.</p>
                <a className="src" href="https://www.cnnbrasil.com.br/economia/money/negocios/dia-da-pizza-ifood-tem-50-milhoes-de-pedidos-no-1o-semestre/" target="_blank" rel="noopener noreferrer">Levantamento do iFood, via CNN Brasil ↗</a>
              </article>
              <article className="stat stat-week" data-reveal="" style={delay(100)}>
                <div className="week" aria-hidden="true"><span>Seg</span><span>Ter</span><span>Qua</span><span>Qui</span><span className="hot">Sex</span><span className="hot peak">Sáb<i>pico</i></span><span className="hot">Dom</span></div>
                <p className="stat-num">62%</p>
                <p className="stat-txt">preferem pedir pizza entre sexta e domingo no iFood, e o <b>sábado</b> é o dia com mais compras. Dá para começar só nas noites de fim de semana.</p>
                <p className="src">Fonte: InfoMoney</p>
              </article>
              <article className="stat stat-clock" data-reveal="" style={delay(140)}>
                <svg className="clock" viewBox="0 0 120 120" aria-hidden="true"><circle className="clock-track" cx="60" cy="60" r="48" /><circle className="clock-arc" cx="60" cy="60" r="48" pathLength="100" /><text x="60" y="56" textAnchor="middle" className="clock-t1">18h</text><text x="60" y="72" textAnchor="middle" className="clock-t2">às 23h</text></svg>
                <p className="stat-num">95%</p>
                <p className="stat-txt">dos pedidos de pizza no iFood acontecem no <b>jantar</b>, considerando todos os dias da semana.</p>
                <p className="src">Fonte: Mercado &amp; Consumo</p>
              </article>
              <article className="stat stat-hood" data-reveal="" style={delay(180)}>
                <div className="hood" aria-hidden="true"><i /><i /><i /><b /></div>
                <p className="stat-num stat-word">Bairro</p>
                <p className="stat-txt">As <b>pizzarias de bairro</b> são as preferidas dos brasileiros. Seu ponto de partida pode estar nas pessoas que moram perto de você.</p>
                <p className="src">Fonte: pesquisa do Instituto Foodservice Brasil</p>
              </article>
            </div>
            <p className="market-close" data-reveal="">Esses números mostram o tamanho do mercado. Mas começar é outra questão: <em>como encaixar a produção na sua vida e chegar aos primeiros clientes?</em></p>
          </div>
        </section>

        <section className="section mind" id="cabeca">
          <div className="wrap">
            <div className="section-head center"><Kicker number="03">O que passa pela sua cabeça</Kicker><h2 className="display h2" data-reveal="" style={delay(60)}>A oportunidade existe. Mas será que <em>cabe na sua rotina?</em></h2></div>
            <div className="thoughts">
              {internalDialogue.map((thought, index) => <blockquote key={thought} className="thought" data-reveal="" style={delay(index * 60)}><p>{thought}</p></blockquote>)}
            </div>
            <div className="mind-answer" data-reveal="">
              <p>Essas dúvidas fazem parte da decisão. Por isso o começo precisa ser organizado: saber o que comprar, quanto produzir e quanto cobrar antes de aceitar os pedidos.</p>
              <p className="pullline">E não basta a pizza ficar boa. Quem mora perto precisa descobrir que você está vendendo.</p>
            </div>
            <aside className="mind-answer" data-reveal="" aria-label="Onde você quer estar daqui a 10 anos">
              <p className="pullline">Mas, no fundo, você sabe: continuando no mesmo lugar, os sonhos continuam esperando.</p>
              <p>Mudar de vida não começa num dia perfeito. Começa com uma atitude, e ela pode ser tomada hoje. Então pense com calma: onde você quer estar daqui a 10 anos?</p>
            </aside>
          </div>
        </section>

        <section className="section edge" id="diferencial">
          <div className="wrap">
            <div className="edge-grid">
              <div className="edge-copy">
                <Kicker number="04">Nosso diferencial</Kicker>
                <h2 className="display h2" data-reveal="" style={delay(60)}>Seu cardápio na frente de <em>quem mora perto.</em></h2>
                <p className="lead" data-reveal="" style={delay(120)}>Os anúncios pagos no Instagram e no Facebook divulgam o seu cardápio na região que você atende. A divulgação trabalha a seu favor: apresenta sua pizza a possíveis clientes e ajuda a transformar interesse em pedido.</p>
                <ol className="mini-steps" data-reveal="" style={delay(160)}>
                  <li><b>Crie o anúncio</b> com fotos, vídeos e uma oferta clara.</li>
                  <li><b>Escolha a região</b> que o seu delivery consegue atender.</li>
                  <li><b>Acompanhe os resultados</b> para decidir o que ajustar e onde investir.</li>
                </ol>
              </div>
              <figure className="edge-art" data-reveal="" style={delay(100)}>
                <img src={anuncio.url} alt="Celular mostrando um anúncio patrocinado de uma pizzaria de bairro no Facebook" loading="lazy" width={900} height={900} />
                <figcaption>Imagem ilustrativa</figcaption>
              </figure>
            </div>
            <div className="clickbyclick">
              <div className="cbc-copy" data-reveal=""><h3 className="display h3">A tela real do Facebook, <em>clique por clique.</em></h3><p>Você acompanha cada clique junto com a aula, bem de perto. Veja como esse caminho funciona na prática com o Gil, fundador do método.</p></div>
              <div className="cbc-media" data-reveal="" style={delay(80)}>
                <VideoFrame video={meioVideo} poster={meioPoster} label="Gil, fundador do método, explica como funcionam os anúncios para a região, 1 minuto e 50 segundos" />
                <TicketRail />
              </div>
            </div>
          </div>
        </section>

        <section className="section teacher" id="quem-ensina" aria-labelledby="fundador-title">
          <div className="wrap teacher-grid">
            <div data-reveal=""><VideoFrame video={chamadaVideo} poster={chamadaPoster} label="Vídeo de apresentação do Gil, 30 segundos" /></div>
            <div className="teacher-copy">
              <Kicker number="05">Quem ensina</Kicker>
              <h2 id="fundador-title" className="display h2" data-reveal="" style={delay(60)}>Sou o Gil. Antes da pizzaria, <em>eu era CLT.</em></h2>
              <div className="prose" data-reveal="" style={delay(120)}><p>Conheço a rotina de terminar o expediente e ainda pensar em como aumentar a renda.</p><p>Minha experiência vem de 10 anos de pizzaria e quatro lojas abertas. Foi dessa prática que nasceu o Método Pizza e Renda: um caminho organizado para quem está dando os primeiros passos.</p></div>
              <ul className="badges" data-reveal="" style={delay(160)}><li><b>Ex-CLT</b></li><li><b>10 anos</b> de pizzaria</li><li><b>4 lojas</b> abertas</li><li>Atendimento no <b>WhatsApp</b></li></ul>
            </div>
          </div>
        </section>

        <section className="section path" id="como-funciona">
          <div className="wrap path-grid">
            <div className="path-intro"><Kicker number="06">Como funciona</Kicker><h2 className="display h2" data-reveal="" style={delay(60)}>Da primeira compra aos <em>primeiros pedidos.</em></h2><p className="lead" data-reveal="" style={delay(120)}>Você entra na plataforma Kiwify, assiste às aulas no seu ritmo e avança uma etapa de cada vez. Surgiu uma dúvida? Chama no WhatsApp e continua de onde parou.</p></div>
            <ol className="timeline" data-timeline="" style={{ "--p": 0 } as CSSProperties}>
              {methodSteps.map(([title, description], index) => <li className="tl" data-reveal="" key={title}><span className="tl-n">{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div></li>)}
              {!learningPlan.salesAreGuaranteed && <li className="tl-note" data-reveal="">As primeiras 20 vendas são uma meta, sem prazo ou resultado garantido. Os pedidos dependem da sua execução e da demanda na sua região.</li>}
            </ol>
          </div>
        </section>

        <section className="section menu" id="cardapio">
          <div className="wrap">
            <div className="menu-board" data-reveal="">
              <header className="menu-head"><p className="menu-eyebrow">Método Pizza e Renda</p><h2 className="display menu-title">O cardápio <em>do curso</em></h2><p className="menu-sub">As respostas que você vai encontrar em cada módulo</p></header>
              <ol className="menu-list">
                {modules.map(([name, description], index) => <li key={name} className={index === modules.length - 1 ? "m-special" : undefined}><span className="m-n">{String(index + 1).padStart(2, "0")}</span><span className="m-name">{name}</span><i className="m-dots" /><p>{description}</p></li>)}
              </ol>
            </div>
          </div>
        </section>

        <section className="section doubts" id="duvidas">
          <div className="wrap">
            <div className="section-head"><Kicker number="07">Dúvidas antes de começar</Kicker><h2 className="display h2" data-reveal="" style={delay(60)}>Agora que você conhece o caminho, <em>o que falta para começar?</em></h2></div>
            <div className="objections">
              {objections.map(([question, answer], index) => <article className="obj" data-reveal="" style={delay(index * 50)} key={question}><span className="obj-n">{String(index + 1).padStart(2, "0")}</span><h3>{question}</h3><p>{answer}</p></article>)}
            </div>
            <FaqSection />
          </div>
        </section>

        <section className="section enroll" id="matricula">
          <div className="wrap enroll-grid">
            <div className="guarantee" data-reveal="">
              <div className="seal" aria-hidden="true">
                <svg viewBox="0 0 200 200" className="seal-ring"><defs><path id="seal-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs><text><textPath href="#seal-path">GARANTIA INCONDICIONAL · 7 DIAS · SEM PERGUNTAS · </textPath></text></svg>
                <span className="seal-7">7</span><span className="seal-days">dias</span>
              </div>
              <h2 className="display h3">Garantia incondicional <em>de 7 dias</em></h2>
              <p>Entre no curso, assista às aulas e teste as receitas. Se em até 7 dias você achar que o Método Pizza e Renda não é para você, é só pedir o reembolso: devolvemos 100% do valor pago, sem perguntas e sem burocracia.</p>
              <p className="fine">O curso está hospedado na plataforma Kiwify. Não garantimos retornos financeiros, porque eles dependem de diversos fatores.</p>
            </div>
            <div className="ticket" data-reveal="" style={delay(80)}>
              <div className="ticket-paper">
                <p className="t-head">Comanda · Sua matrícula</p><p className="t-sub">Método Pizza e Renda</p>
                <ul className="t-items">{includedItems.map((item) => <li key={item}><span>{item}</span><b>incluído</b></li>)}</ul>
                {offer.price && <div className="t-total"><span>Total</span><p>{priceParts ? <><small>{priceParts[1]}</small> {priceParts[2]}</> : offer.price}</p></div>}
                <CheckoutLink className="btn btn-red btn-block">Quero entrar no Método Pizza e Renda<Arrow /></CheckoutLink>
                <p className="t-foot">O valor é do curso. Ingredientes, utensílios, embalagens e anúncios têm custos separados.<br />* Conforme a disponibilidade das plataformas na sua região.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="final">
          <div className="wrap final-inner">
            <h2 className="display final-title" data-reveal="">Dê o primeiro passo <em>no seu ritmo.</em></h2>
            <p className="lead" data-reveal="" style={delay(60)}>Comece pela primeira aula, organize a sua cozinha e avance uma etapa de cada vez.</p>
            <div data-reveal="" style={delay(120)}><CheckoutLink className="btn btn-cheese btn-lg">Quero entrar no método<Arrow /></CheckoutLink></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-grid">
          <div className="f-brand"><img src={logo.url} alt="Método Pizza e Renda" width={480} height={480} loading="lazy" /></div>
          <div className="f-col"><p className="f-label">Contato</p><a href="mailto:pizzaerenda@gmail.com">pizzaerenda@gmail.com</a></div>
          <div className="f-col f-jumper"><img src={jumperLogo.url} alt="" width={269} height={320} loading="lazy" /><p>Um curso desenvolvido pela <b>Jumper Soluções</b></p></div>
        </div>
        <div className="wrap f-bottom">
          <p>© 2026 Método Pizza e Renda · Não garantimos o resultado, por depender de múltiplos fatores.</p>
          <p className="f-legal"><a href="/politica-de-privacidade">Política de privacidade</a><button type="button" onClick={() => window.dispatchEvent(new Event(COOKIE_PREFERENCES_EVENT))}>Preferências de cookies</button></p>
        </div>
      </footer>
      <CookieConsent />
    </>
  );
}
