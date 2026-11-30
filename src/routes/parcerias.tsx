import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, Handshake, MessageCircle, PackageCheck } from "lucide-react";
import { logoImages } from "@/assets/lhl";
import { WHATSAPP_NUMBER } from "@/lib/orders-storage";

const pageUrl = "https://www.lhlfestas.com.br/parcerias";
const heroImage = "/parcerias/40-anos-lilas.webp";
const title = "Parcerias para buffets e salões | LHL Festas";
const description =
  "Decoração sob encomenda para buffets e salões de festas. Conheça os modelos de parceria da LHL Festas, com projeto, montagem e desmontagem no local.";
const message =
  "Olá! Quero conversar sobre uma parceria com a LHL Festas.\n\nNome do espaço: \nCidade: ";
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const gallery = [
  {
    image: "/parcerias/infantil-princesas.webp",
    caption: "Festa infantil",
    alt: "Cenário de princesas com balões em tons pastel e mesas cor-de-rosa",
  },
  {
    image: "/parcerias/aniversario-rose.webp",
    caption: "Aniversário adulto",
    alt: "Painel de aniversário com balões rosé e dourados sobre cilindros brancos",
  },
  {
    image: "/parcerias/painel-e-flores.webp",
    caption: "Painel com monograma",
    alt: "Painel azul-marinho com monograma dourado, mesas de vidro e flores brancas",
  },
  {
    image: "/parcerias/painel-botanico.webp",
    caption: "Cenário botânico",
    alt: "Painel dourado com folhagens ilustradas, flores e mesas claras",
  },
];

const partnershipModels = [
  {
    title: "Indicação com comissão",
    description:
      "Seu espaço indica a LHL ao cliente. Nossa equipe conversa diretamente com ele e, quando a decoração é contratada, seu espaço recebe a comissão combinada.",
    Icon: Handshake,
  },
  {
    title: "Decoração incluída no pacote do espaço",
    description:
      "Seu espaço oferece a decoração da LHL junto com o pacote da festa. Definimos com você o que entra na oferta e cuidamos da execução em cada evento.",
    Icon: PackageCheck,
  },
];

export const Route = createFileRoute("/parcerias")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: pageUrl },
      { property: "og:image", content: `https://www.lhlfestas.com.br${heroImage}` },
    ],
    links: [{ rel: "canonical", href: pageUrl }],
  }),
  component: ParceriasPage,
});

function WhatsAppLink() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#651421] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#842536] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#651421]"
    >
      <MessageCircle className="size-5" aria-hidden="true" />
      Conversar pelo WhatsApp
    </a>
  );
}

function ParceriasPage() {
  return (
    <div id="pagina-parcerias" className="min-h-screen bg-[#fffaf6] text-[#302326]">
      <header className="border-b border-[#eadbd5] bg-[#fffaf6]">
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:h-[82px]">
          <Link to="/" aria-label="LHL Festas, início">
            <img src={logoImages[0]} alt="LHL Festas" className="h-[52px] w-auto lg:h-[60px]" />
          </Link>
          <nav aria-label="Menu principal" className="flex items-center gap-4 text-sm sm:gap-7">
            <Link to="/" className="hover:text-[#9e4053]">
              Início
            </Link>
            <Link to="/catalogo" className="hover:text-[#9e4053]">
              Catálogo
            </Link>
            <Link
              to="/parcerias"
              aria-current="page"
              className="font-semibold text-[#9e4053] underline underline-offset-8"
            >
              Parcerias
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="bg-[#f8ebe6]">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-9 sm:px-8 sm:py-14 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#9e4053]">
                Parcerias para buffets e salões de festas
              </p>
              <h1 className="mt-4 max-w-[14ch] font-serif text-[clamp(2.7rem,5.2vw,5.5rem)] leading-[.98] tracking-tight">
                Seu espaço, <span className="text-[#9e4053]">qualquer tema.</span>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#59464b] sm:text-lg">
                A LHL Festas cria qualquer tema sob encomenda, inclusive fora do catálogo. Fazemos
                decoração para festas infantis, adultas, de 15 anos e eventos corporativos.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                <WhatsAppLink />
                <a
                  href="#modelos"
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#651421] hover:underline"
                >
                  Ver modelos de parceria <ArrowDown className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <figure>
              <img
                src={heroImage}
                alt="Decoração lilás de 40 anos com balões, painéis personalizados e o número 40"
                width={1080}
                height={1440}
                fetchPriority="high"
                className="aspect-[4/5] w-full rounded-3xl object-cover object-[center_54%] sm:aspect-square"
              />
              <figcaption className="mt-2.5 text-sm text-[#665357]">
                Aniversário de 40 anos com decoração lilás
              </figcaption>
            </figure>
          </div>
        </section>

        <section
          id="modelos"
          aria-labelledby="modelos-titulo"
          className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20"
        >
          <h2 id="modelos-titulo" className="font-serif text-4xl leading-tight sm:text-5xl">
            Modelos de parceria
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-[#665357]">
            Adaptamos o projeto às dimensões e à estrutura do seu espaço. Combinamos os horários com
            a sua equipe e cuidamos da montagem antes da festa e da desmontagem ao final.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {partnershipModels.map(({ title, description, Icon }) => (
              <article
                key={title}
                className="rounded-3xl border border-[#ead4cb] bg-white p-6 sm:p-8"
              >
                <Icon className="size-7 text-[#9e4053]" aria-hidden="true" />
                <h3 className="mt-4 font-serif text-3xl leading-tight">{title}</h3>
                <p className="mt-3 max-w-lg leading-relaxed text-[#665357]">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="galeria-titulo" className="bg-[#fae9e5]">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
            <h2 id="galeria-titulo" className="font-serif text-4xl leading-tight sm:text-5xl">
              Decorações realizadas pela LHL
            </h2>
            <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4">
              {gallery.map(({ image, caption, alt }) => (
                <figure key={image}>
                  <img
                    src={image}
                    alt={alt}
                    width={615}
                    height={820}
                    loading="lazy"
                    decoding="async"
                    className="w-full rounded-2xl"
                  />
                  <figcaption className="mt-2 text-sm font-semibold text-[#665357]">
                    {caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="corporativo-titulo"
          className="mx-auto grid max-w-7xl items-center gap-7 px-5 py-14 sm:px-8 lg:grid-cols-[.7fr_1.3fr] lg:gap-12 lg:py-20"
        >
          <div>
            <h2 id="corporativo-titulo" className="font-serif text-4xl leading-tight sm:text-5xl">
              Eventos corporativos
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-[#665357]">
              Usamos as cores e a identidade da marca para criar cenários para confraternizações,
              lançamentos e comemorações de empresas.
            </p>
          </div>
          <figure>
            <img
              src="/parcerias/strutech.webp"
              alt="Salão decorado para a Strutech com balões azuis e laranjas, painel de marca e arranjos nas mesas"
              width={1280}
              height={645}
              loading="lazy"
              decoding="async"
              className="w-full rounded-3xl"
            />
            <figcaption className="mt-3 text-sm text-[#665357]">
              Projeto de decoração corporativa para a Strutech
            </figcaption>
          </figure>
        </section>

        <section aria-labelledby="contato-parcerias" className="bg-[#f8ebe6]">
          <div className="mx-auto flex max-w-7xl flex-col items-start gap-5 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 id="contato-parcerias" className="font-serif text-4xl leading-tight">
                Vamos conversar sobre seu espaço?
              </h2>
              <p className="mt-3 leading-relaxed text-[#665357]">
                Envie o nome do espaço e a cidade pelo WhatsApp.
              </p>
            </div>
            <WhatsAppLink />
          </div>
        </section>
      </main>
    </div>
  );
}
