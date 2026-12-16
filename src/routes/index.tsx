import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Instagram, MapPin, Menu, MessageCircle, X } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/orders-storage";
import homeCss from "../home-2027.css?url";

const asset = (name: string) => "/lhl-2027/" + name + ".webp";
const budget = "/orcamento?tipoSolicitacao=festa-com-montagem&origem=home-2027";
const wa = (message: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
const contact = wa("Olá! Quero planejar minha festa com montagem com a LHL Festas.");
const categories = [
  { name: "Infantil", image: "primeiro-aninho", alt: "Cenário rosa de primeiro aniversário", copy: "Do primeiro aninho aos temas favoritos, cenários que encantam toda a família.", href: budget + "&descricao=Festa%20infantil" },
  { name: "Adulto", image: "adulto-preto-dourado", alt: "Decoração de aniversário em preto e dourado", copy: "Aniversários, celebrações e encontros com personalidade e elegância.", href: budget + "&descricao=Festa%20adulta" },
  { name: "Corporativo", image: "tropical-bubbles", alt: "Composição de balões em diferentes alturas e cores", copy: "Inaugurações, ações de marca, confraternizações e instalações de balões.", href: wa("Olá! Gostaria de um orçamento de decoração corporativa.") },
];
const collections = [
  { name: "Petite", price: "599,90", copy: "Uma celebração delicada, com os detalhes essenciais." },
  { name: "Essence", price: "799,90", copy: "Uma composição equilibrada, cheia de personalidade." },
  { name: "Signature", price: "1.199,90", copy: "Cenários elaborados para momentos inesquecíveis." },
  { name: "Grand Luxury", price: "1.599,90", copy: "Projetos de maior impacto, pensados para o seu evento." },
];
const nav = [
  { title: "Celebrações", href: "#celebracoes" }, { title: "Coleções", href: "#colecoes" },
  { title: "Portfólio", href: "/decoracoes" }, { title: "Sobre nós", href: "#sobre" },
  { title: "Parcerias", href: "/parcerias" }, { title: "Loja", href: "/loja-personalizados" },
];

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "LHL Festas | Decorações com montagem em São Caetano e ABC" },
      { name: "description", content: "Decorações com montagem e desmontagem para festas infantis, adultas e eventos corporativos. São Caetano do Sul, ABC Paulista e bairros selecionados de São Paulo." },
      { property: "og:title", content: "LHL Festas — Celebrações com identidade" },
      { property: "og:description", content: "Decorações com montagem para as grandes histórias da sua vida." },
      { property: "og:image", content: "https://www.lhlfestas.com.br/lhl-2027/celebracao-flores.webp" },
      { property: "og:url", content: "https://www.lhlfestas.com.br/" },
      { name: "twitter:title", content: "LHL Festas — Celebrações com identidade" },
      { name: "twitter:description", content: "Festas com montagem no ABC e em bairros selecionados de São Paulo." },
      { name: "twitter:image", content: "https://www.lhlfestas.com.br/lhl-2027/celebracao-flores.webp" },
    ],
    links: [{ rel: "stylesheet", href: homeCss }, { rel: "canonical", href: "https://www.lhlfestas.com.br/" }],
  }),
});

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="lhl27" id="home-top">
      <a className="lhl27-skip" href="#conteudo">Pular para o conteúdo</a>
      <header className="lhl27-header">
        <div className="lhl27-location"><MapPin size={13} aria-hidden="true" /> São Caetano do Sul · ABC Paulista · São Paulo (bairros selecionados)</div>
        <div className="lhl27-shell lhl27-nav">
          <a href="#home-top" aria-label="LHL Festas — início"><img className="lhl27-logo" src={asset("logo")} alt="LHL Festas" width="68" height="68" /></a>
          <nav aria-label="Menu principal" className="lhl27-desktop">{nav.map((item) => <a key={item.href} href={item.href}>{item.title}</a>)}</nav>
          <a className="lhl27-button lhl27-header-cta" href={budget}>Solicitar orçamento <ArrowUpRight size={16} aria-hidden="true" /></a>
          <button className="lhl27-toggle" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-controls="lhl27-mobile" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <nav className="lhl27-mobile" id="lhl27-mobile" aria-label="Menu para celular">{nav.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.title}</a>)}<a href={budget} onClick={() => setMenuOpen(false)}>Solicitar orçamento</a></nav>}
      </header>
      <main id="conteudo">
        <section className="lhl27-hero" aria-labelledby="lhl27-title">
          <div className="lhl27-hero-copy">
            <span className="lhl27-kicker">Decorações com montagem</span>
            <h1 id="lhl27-title">Grandes histórias merecem <em>cenários inesquecíveis.</em></h1>
            <p>Da infância às grandes conquistas, criamos decorações que traduzem a essência do seu momento. Você celebra. Nós cuidamos do cenário.</p>
            <div className="lhl27-actions"><a className="lhl27-button" href={budget}>Planejar minha festa <ArrowRight size={18} aria-hidden="true" /></a><a className="lhl27-outline" href="#celebracoes">Conhecer a LHL</a></div>
            <div className="lhl27-hero-note">Projeto personalizado <span>·</span> Montagem e desmontagem</div>
          </div>
          <figure className="lhl27-hero-photo"><img src={asset("celebracao-flores")} alt="Decoração LHL com flores, painéis iluminados e mesa dourada" fetchPriority="high" /><figcaption>Decoração do acervo LHL Festas</figcaption></figure>
        </section>
        <section id="celebracoes" className="lhl27-section lhl27-shell">
          <div className="lhl27-heading"><div><span className="lhl27-kicker">O seu momento</span><h2>Uma festa para cada <em>história.</em></h2></div><p>Composições personalizadas, pensadas para o tema, o ambiente e o significado de cada celebração.</p></div>
          <div className="lhl27-categories">{categories.map((c) => <article key={c.name} className="lhl27-category"><img src={asset(c.image)} alt={c.alt} loading="lazy" /><div><h3>{c.name}</h3><p>{c.copy}</p><a href={c.href}>Planejar {c.name === "Corporativo" ? "meu evento" : "minha festa"} <ArrowUpRight size={18} aria-hidden="true" /></a></div></article>)}</div>
        </section>
        <section id="colecoes" className="lhl27-collection">
          <div className="lhl27-shell lhl27-section"><div className="lhl27-heading"><div><span className="lhl27-kicker">Coleção LHL 2027</span><h2>Escolha como <em>celebrar.</em></h2></div><p>Quatro possibilidades de composição. Cada projeto é personalizado de acordo com a sua festa.</p></div>
          <div className="lhl27-collections">{collections.map((c) => <article key={c.name}><h3>{c.name}</h3><p>{c.copy}</p><span className="lhl27-from">A partir de</span><div className="lhl27-price">R$ {c.price}</div><a href={wa("Olá! Gostaria de uma proposta da coleção " + c.name + ".")}>Solicitar proposta <ArrowUpRight size={15} aria-hidden="true" /></a></article>)}</div>
          <p className="lhl27-disclaimer">Valores iniciais. A proposta final considera composição, data, local e detalhes do evento.</p></div>
        </section>
        <section className="lhl27-section lhl27-shell lhl27-balloons"><img src={asset("tropical-bubbles")} alt="Arranjos coloridos de balões e bubbles do acervo LHL" loading="lazy" /><div><span className="lhl27-kicker">Design com balões</span><h2>Volume, cor e <em>movimento.</em></h2><p>Arcos, instalações e bubbles que transformam o ambiente, em festas, lojas e eventos.</p><dl>{[["Light", "R$ 100/m"], ["Standard", "R$ 150/m"], ["Luxury", "R$ 220/m"]].map(([name, price]) => <div key={name}><dt>{name}</dt><dd>A partir de {price}</dd></div>)}</dl><a className="lhl27-button" href={wa("Olá! Quero um orçamento de decoração com balões.")}>Orçar balões <ArrowRight size={16} aria-hidden="true" /></a></div></section>
        <section className="lhl27-portfolio lhl27-section"><div className="lhl27-shell"><div className="lhl27-heading"><div><span className="lhl27-kicker">Portfólio real</span><h2>Inspiração que <em>vira realidade.</em></h2></div><a className="lhl27-outline" href="/decoracoes">Ver todas as decorações <ArrowUpRight size={16} aria-hidden="true" /></a></div><div className="lhl27-gallery">{[["princesas", "Decoração infantil com tema princesas"], ["adulto-rose", "Decoração rosé com arco orgânico de balões"], ["jurassico", "Decoração de festa com tema jurássico"]].map(([name, alt]) => <img key={name} src={asset(name)} alt={alt} loading="lazy" />)}</div></div></section>
        <section id="sobre" className="lhl27-section lhl27-shell lhl27-about"><div><span className="lhl27-kicker">Quem somos</span><h2>Uma empresa de família. <em>Uma paixão por celebrar.</em></h2></div><div><p>Somos Vitor e Josi, à frente da LHL Festas. Acreditamos que cada comemoração carrega uma história única. Por isso, cuidamos de cada projeto, da escolha dos elementos à execução no local, com atenção aos detalhes.</p><p>Atendemos São Caetano do Sul, todo o ABC Paulista e bairros selecionados de São Paulo, mediante consulta.</p><a className="lhl27-textlink" href="https://www.instagram.com/lhl_festas/" target="_blank" rel="noreferrer"><Instagram size={18} aria-hidden="true" /> Acompanhe @lhl_festas <ArrowUpRight size={16} aria-hidden="true" /></a></div></section>
        <section className="lhl27-extras lhl27-shell"><a href="/parcerias"><h3>Salões e buffets</h3><p>Conheça nossas possibilidades de parceria.</p><ArrowUpRight size={22} aria-hidden="true" /></a><a href="/catalogo"><h3>Catálogo de capas</h3><p>Explore temas e estampas do nosso acervo.</p><ArrowUpRight size={22} aria-hidden="true" /></a><a href="/loja-personalizados"><h3>Loja de personalizados</h3><p>Encontre os complementos da sua festa.</p><ArrowUpRight size={22} aria-hidden="true" /></a></section>
        <section className="lhl27-final"><div className="lhl27-shell"><h2>Vamos transformar sua próxima <em>celebração?</em></h2><p>Conte sua ideia. A LHL prepara um projeto para você.</p><div className="lhl27-actions"><a className="lhl27-button" href={budget}>Solicitar orçamento <ArrowRight size={18} aria-hidden="true" /></a><a className="lhl27-outline" href="/consultor">Abrir consultor de festas</a></div></div></section>
      </main>
      <footer className="lhl27-footer"><div className="lhl27-shell lhl27-footer-grid"><div><img src={asset("logo")} alt="LHL Festas" width="90" height="90" /><p>Decorações com montagem<br />São Caetano do Sul · ABC · São Paulo</p></div><div><h3>Explore</h3><a href="#celebracoes">Celebrações</a><a href="#colecoes">Coleções</a><a href="/decoracoes">Decorações</a><a href="/catalogo">Catálogo de capas</a><a href="/loja-personalizados">Loja</a><a href="/parcerias">Parcerias</a></div><div><h3>Contato</h3><a href={contact} target="_blank" rel="noreferrer">WhatsApp · (11) 92554-3380</a><a href="https://www.instagram.com/lhl_festas/" target="_blank" rel="noreferrer">@lhl_festas</a><p>Atendimento das 8h às 18h</p><a href="/privacidade">Política de privacidade</a><a href="/admin">Área da equipe</a></div></div><div className="lhl27-shell lhl27-copyright">© 2027 LHL Festas.</div></footer>
      <a href={contact} className="lhl27-whatsapp" target="_blank" rel="noreferrer" aria-label="Falar com a LHL pelo WhatsApp"><MessageCircle size={24} aria-hidden="true" /></a>
    </div>
  );
}
