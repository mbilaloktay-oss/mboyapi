// MBO Yapı Sistem — statik site üreticisi.
// Bağımlılık yok. Çalıştırma:  node build.js
// Çıktı: dist/  (doğrudan herhangi bir sunucuya veya GitHub Pages'e konabilir)

import { mkdirSync, writeFileSync, readFileSync, cpSync, rmSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { site, waLink } from "./content/site.js";
import { services, serviceGroups, serviceClosing } from "./content/services.js";
import { projects, featuredProjects, teamProjectSlugs } from "./content/projects.js";
import { home, about, contact } from "./content/pages.js";
import { articles, templates, templatesIntro, templatesDisclaimer } from "./content/documents.js";
import { projectImages, imgUrl, serviceImages } from "./content/images.js";
import { forms } from "./content/forms.js";
import { systems, hubSystems, systemsIntro, whyOneHand, howWeWork, maintenance, defaultRole, kvkkAssurance, systemPhotos } from "./content/sistemler.js";
import { kvkk } from "./content/kvkk.js";
import { systemDetails, detailNotes } from "./content/sistemler-detay.js";
import { systemExtras, benefitsNote } from "./content/sistemler-avantaj.js";
import { guides, guideCategories, guidesIntro, guideAuthor, guideDate } from "./content/rehberler.js";
import { calcShared, calcHub, calculators } from "./content/hesaplamalar.js";
import { page, sectionHead, specList, checklist, esc, rich, articleBody, organizationSchema } from "./lib/layout.js";

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, "dist");

const written = [];
const BUILD_DATE = new Date().toISOString().slice(0, 10);

function emit(path, html) {
  const file = path === "/" ? "index.html" : join(path.replace(/^\/|\/$/g, ""), "index.html");
  const full = join(OUT, file);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, html, "utf8");
  written.push(path);
}

const [AUTHOR_NAME, AUTHOR_TITLE] = guideAuthor.split(", ");

/** Article şeması: doküman merkezi rehber ve teknik yazıları için. */
function articleSchema(headline, description, path, published) {
  return {
    "@type": "Article",
    headline,
    description,
    inLanguage: "tr",
    datePublished: published,
    dateModified: BUILD_DATE,
    author: { "@type": "Person", name: AUTHOR_NAME, jobTitle: AUTHOR_TITLE },
    publisher: { "@type": "Organization", name: site.name, url: `${site.domain}/` },
    mainEntityOfPage: `${site.domain}${path}`,
  };
}

/** Service şeması: sistem paketleri ve ruhsat sayfası için. */
function serviceSchema(name, description, path) {
  return {
    "@type": "Service",
    name,
    description,
    url: `${site.domain}${path}`,
    provider: { "@type": "Organization", name: site.name, url: `${site.domain}/` },
  };
}

/** "Teklif iste" bölümü: e-posta konusu "[TEKLIF-WEB] <etiket>", WhatsApp ve telefon. */
function quoteSection(label, { heading = `${label} için teklif alın`, noun = "", alt = true } = {}) {
  const c = site.contact;
  const tag = `[TEKLIF-WEB] ${label}`;
  const mail = `mailto:${c.email}?subject=${encodeURIComponent(tag)}&body=${encodeURIComponent(`Merhaba, ${label}${noun} için teklif almak istiyorum.\n\nTesis türü / konum:\nKısa açıklama:\n`)}`;
  const wa = waLink(`Merhaba, mboyapi.com üzerinden ${label}${noun} için teklif almak istiyorum.`);
  return `<section class="section${alt ? " section--alt" : ""} section--tight">
    <div class="wrap">
      ${sectionHead("Teklif iste", heading, "Tesis türünü ve ihtiyacınızı kısaca yazmanız yeterli; size dönüş yapıp keşif ve teklif sürecini birlikte planlayalım.")}
      <div class="channels">
        <a class="channel channel--primary" href="${mail}">
          <span class="channel__tag">E-posta · teklif iste</span>
          <span class="channel__value">${esc(c.email)}</span>
          <span class="channel__note">Konu satırı hazır gelir: ${esc(tag)}</span>
        </a>
        <a class="channel" href="${wa}" rel="noopener">
          <span class="channel__tag">WhatsApp</span>
          <span class="channel__value">${esc(c.phone)}</span>
          <span class="channel__note">Mesajınız hazır yazılı açılır.</span>
        </a>
        <a class="channel" href="${c.phoneHref}">
          <span class="channel__tag">Telefon</span>
          <span class="channel__value">${esc(c.phone)}</span>
          <span class="channel__note">${esc(c.hours[0][0])} ${esc(c.hours[0][1])}</span>
        </a>
      </div>
    </div>
  </section>`;
}

/* ------------------------------------------------------------------ ana sayfa */

function buildHome() {
  const featured = featuredProjects
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter(Boolean);
  const bullets = (items) => `<ul>${items.map((i) => `<li>${rich(i)}</li>`).join("")}</ul>`;

  const body = `
  <section class="hero">
    <div class="wrap">
      <h1>${esc(home.title)}</h1>
      ${home.lead.map((p) => `<p class="lead hero__lead">${esc(p)}</p>`).join("\n      ")}
      <div class="hero__actions">
        <a class="btn" href="/kesif-iste/">Keşif İste</a>
        <a class="btn btn--ghost" href="${site.contact.whatsapp}" rel="noopener">WhatsApp</a>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      ${sectionHead("01 — Çözüm paketleri", home.systemsTitle, home.systemsText)}
      <div class="grid-services">
        ${hubSystems
          .map(
            (s) => `<a class="svc${s.hub ? " svc--wide" : ""}" href="/sistemler/${s.slug}/">
          <span class="svc__num">${esc(s.index)}</span>
          <span class="svc__title">${esc(s.title)}</span>
          <span class="svc__text">${esc(s.summary)}</span>
          <span class="svc__more">Paketi incele →</span>
        </a>`
          )
          .join("\n        ")}
      </div>
      <div class="mt-6">
        <a class="btn btn--ghost" href="/sistemler/">${esc(home.systemsLink)}</a>
      </div>
    </div>
  </section>

  <section class="section section--alt">
    <div class="wrap">
      ${sectionHead("02 — Uzmanlık", home.servicesTitle, home.servicesText)}
      <div class="grid-services">
        ${serviceGroups
          .filter((g) => g.text)
          .map(
            (g, i) => `<a class="svc" href="/hizmetler/#${g.id}">
          <span class="svc__num">${String(i + 1).padStart(2, "0")}</span>
          <span class="svc__title">${esc(g.title)}</span>
          <span class="svc__text">${esc(g.text)}</span>
          <span class="svc__more">Detaylı bilgi →</span>
        </a>`
          )
          .join("\n        ")}
      </div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="wrap">
      ${sectionHead("03 — Yaklaşım", home.whyTitle)}
      <div class="prose article">
        ${bullets(home.why)}
      </div>
    </div>
  </section>

  <section class="section section--alt">
    <div class="wrap">
      ${sectionHead("04 — Referanslar", home.projectsTitle)}
      <div class="prose article">
        <p><strong>${esc(home.ownLabel)}</strong></p>
        ${bullets(home.own)}
        <p><strong>${esc(home.teamLabel)}</strong> ${esc(home.teamText)}</p>
        ${bullets(home.team)}
      </div>
      <div class="plates mt-6">
        ${featured
          .map(
            (p) => `<a href="/projeler/${p.slug}/">${plate(p, { w: 640, h: 480 })}</a>`
          )
          .join("\n        ")}
      </div>
      <div class="mt-6">
        <a class="btn btn--ghost" href="/projeler/">${esc(home.projectsLink)}</a>
      </div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="wrap">
      <p class="lead">${esc(home.call)}</p>
      <div class="hero__actions">
        <a class="btn" href="/kesif-iste/">Keşif İste</a>
        <a class="btn btn--ghost" href="${site.contact.whatsapp}" rel="noopener">WhatsApp</a>
        <a class="btn btn--ghost" href="${site.contact.phoneHref}">Telefon</a>
      </div>
    </div>
  </section>`;

  emit(
    "/",
    page({
      title: home.seoTitle,
      description: home.description,
      path: "/",
      body,
      hideCta: true,
      schema: [organizationSchema()],
    })
  );
}

/** WebP kaynağı + JPG yedeği. İlk ekrandaki ana görsel hemen, diğerleri geç yüklenir. */
function picture(src, attrs, eager = false) {
  const load = eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
  const img = `<img src="${src}" ${attrs} ${load} decoding="async">`;
  if (!/^\/gorseller\/.+\.jpg$/.test(src)) return img;
  return `<picture><source type="image/webp" srcset="${src.replace(/\.jpg$/, ".webp")}">${img}</picture>`;
}

/** Teknik rapor şekli gibi çerçeveli fotoğraf plakası. */
function plate(p, { w = 1200, h = 675, no = null, eager = false } = {}) {
  const img = projectImages[p.slug];
  if (!img) return "";
  return `<figure class="plate">
          <span class="plate__frame">
            ${picture(imgUrl(img, w, h), `alt="${esc(img.alt)}" width="${w}" height="${h}"`, eager)}
          </span>
          <figcaption>
            ${no ? `<span class="plate__no">${esc(no)}</span>` : ""}
            <span>${esc(p.name)} — ${esc(p.subtitle)}</span>
            ${img.credit ? `<span class="plate__credit">${esc(img.credit)}</span>` : ""}
          </figcaption>
        </figure>`;
}

function projectRow(p) {
  return `<a class="index__row" href="/projeler/${p.slug}/">
          <span class="index__num">${esc(p.index)}</span>
          <span class="index__name">${esc(p.name)}<span class="index__sub">${esc(p.subtitle)}</span></span>
          <span class="index__kind">${esc(p.kind)}</span>
          <span class="index__role">${esc(p.role)}</span>
          <span class="index__arrow">→</span>
        </a>`;
}

/* ------------------------------------------------------------------ hizmetler */

function buildServices() {
  const body = `
  <section class="pagehead">
    <div class="wrap">
      <span class="label">Uzmanlık alanlarımız</span>
      <h1>Projeden bakıma elektrik, mekanik ve otomasyon hizmetleri</h1>
      <p class="lead">${rich("AVM, otel, ofis, rezidans ve endüstriyel tesislerde elektrik, mekanik ve otomasyon işlerini projeden işletmeye kadar beş grupta yürütüyoruz: proje ve koordinasyon; taahhüt ve uygulama; test, kontrol ve bakım; mağaza, kafe ve mutfak projeleri; ürün ve tedarik. Hazır sistem paketleri için [[/sistemler/|Sistem Çözümleri]] sayfasına bakın.")}</p>
    </div>
  </section>

  ${serviceGroups
    .map(
      (g, i) => `<section class="section${i % 2 ? " section--alt" : ""} section--tight">
    <div class="wrap">
      <div class="sechead">
        <div class="sechead__num">${String(i + 1).padStart(2, "0")}</div>
        <div class="sechead__text">
          <h2 id="${g.id}">${esc(g.title)}</h2>
          ${g.text ? `<p>${esc(g.text)}</p>` : ""}
        </div>
      </div>
      <div class="grid-services">
        ${g.slugs
          .map((slug) => services.find((s) => s.slug === slug))
          .map(
            (s) => `<a class="svc" href="/hizmetler/${s.slug}/">
          <span class="svc__num">${esc(s.index)}</span>
          <span class="svc__title">${esc(s.title)}</span>
          <span class="svc__text">${esc(s.summary)}</span>
          <span class="svc__more">Detaylı bilgi →</span>
        </a>`
          )
          .join("\n        ")}
      </div>
    </div>
  </section>`
    )
    .join("\n\n  ")}`;

  const gruplu = serviceGroups.flatMap((g) => g.slugs);
  if (gruplu.length !== services.length || services.some((s) => !gruplu.includes(s.slug)))
    throw new Error("hizmet grupları ile hizmet kayıtları uyuşmuyor (content/services.js)");

  emit(
    "/hizmetler/",
    page({
      title: "Hizmetler: Proje, Uygulama, Devreye Alma ve Bakım | MBO",
      description:
        "Elektrik, mekanik ve otomasyon hizmetleri beş grupta: proje ve koordinasyon, taahhüt ve uygulama, test ve bakım, mağaza ve mutfak projeleri, tedarik.",
      path: "/hizmetler/",
      body,
      crumbs: [["Hizmetler"]],
    })
  );

  for (const s of services) {
    const others = services.filter((x) => x.slug !== s.slug).slice(0, 3);
    const sbody = `
  <section class="pagehead">
    <div class="wrap">
      <span class="label">Hizmet ${esc(s.index)} — ${esc(s.title)}</span>
      <h1>${esc(s.pageTitle)}</h1>
      ${s.subtitle ? `<p class="lead">${esc(s.subtitle)}</p>` : ""}
    </div>
  </section>

  <section class="section">
    <div class="wrap prose">
      <p class="lead">${rich(s.lead)}</p>
    </div>
  </section>

  ${
    s.points && s.points.length
      ? `<section class="section section--alt section--tight">
    <div class="wrap">
      ${sectionHead("Kapsam", "Neleri üstleniyoruz?")}
      ${specList(s.points)}
    </div>
  </section>`
      : ""
  }

  ${
    s.decisions
      ? `<section class="section section--tight">
    <div class="wrap prose">
      <h2>${esc(s.decisions.title)}</h2>
      <ol>
        ${s.decisions.items.map((i) => `<li>${esc(i)}</li>`).join("\n        ")}
      </ol>
      <p>${esc(s.decisions.note)}</p>
    </div>
  </section>`
      : ""
  }

  ${
    s.steps
      ? `<section class="section section--alt section--tight">
    <div class="wrap">
      ${sectionHead("Süreç", s.steps.title)}
      <ol class="flow">
        ${s.steps.items
          .map(
            (n, i) => `<li class="flow__node"><span class="flow__no">${String(i + 1).padStart(2, "0")}</span><span class="flow__t">${esc(n.t)}</span><span class="flow__s">${esc(n.s)}</span></li>`
          )
          .join("\n        ")}
      </ol>
    </div>
  </section>`
      : ""
  }

  ${
    s.blocks
      ? `<section class="section section--tight">
    <div class="wrap prose article">
      ${s.blocks.map((b) => (b.t === "h2" ? `<h2>${rich(b.x)}</h2>` : guideBlock(b))).join("\n      ")}
    </div>
  </section>`
      : ""
  }

  ${
    s.faq
      ? `<section class="section section--alt section--tight">
    <div class="wrap">
      ${sectionHead("Sık sorulanlar", "Merak edilenler")}
      <div class="faq">
        ${s.faq
          .map((f) => `<details class="faq__item"><summary>${esc(f.q)}</summary><p>${rich(f.a)}</p></details>`)
          .join("\n        ")}
      </div>
    </div>
  </section>`
      : ""
  }

  ${s.quote ? quoteSection(s.quote, { alt: false, ...(s.quoteHeading ? { heading: s.quoteHeading } : {}) }) : ""}

  ${
    s.related
      ? `<section class="section section--alt section--tight">
    <div class="wrap">
      ${sectionHead("İlgili içerik", "Daha fazla bilgi")}
      <div class="index index--links">
        ${s.related
          .map(
            (l) => `<a class="index__row" href="${l.href}"><span class="index__name">${esc(l.label)}</span><span class="index__arrow">→</span></a>`
          )
          .join("\n        ")}
      </div>${s.relatedNote ? `
      <p class="notice mt-6">${rich(s.relatedNote)}</p>` : ""}
    </div>
  </section>`
      : ""
  }

  ${
    s.call
      ? `<section class="cta">
    <div class="wrap">
      <p>${esc(s.call.text)}</p>
      <div class="cta__actions">
        ${s.call.actions
          .map((a, i) => `<a class="btn ${i ? "btn--outline-light" : "btn--light"}" href="${esc(a.href)}">${esc(a.label)}</a>`)
          .join("\n        ")}
      </div>${s.call.note ? `
      <p>${esc(s.call.note).replace(site.contact.email, `<a href="${esc(s.call.noteHref)}">${site.contact.email}</a>`)}</p>` : ""}
    </div>
  </section>`
      : ""
  }

  ${
    s.blocks
      ? ""
      : `<section class="section section--tight">
    <div class="wrap prose">
      <h2>${esc(serviceClosing.title)}</h2>
      <p class="lead mt-4">${esc(serviceClosing.text)}</p>
    </div>
  </section>`
  }

  <section class="section section--alt section--tight">
    <div class="wrap">
      ${sectionHead("Diğer", "Diğer uzmanlık alanlarımız")}
      <div class="grid-services">
        ${others
          .map(
            (o) => `<a class="svc" href="/hizmetler/${o.slug}/">
          <span class="svc__num">${esc(o.index)}</span>
          <span class="svc__title">${esc(o.title)}</span>
          <span class="svc__text">${esc(o.summary)}</span>
          <span class="svc__more">Detaylı bilgi →</span>
        </a>`
          )
          .join("\n        ")}
      </div>
    </div>
  </section>`;

    emit(
      `/hizmetler/${s.slug}/`,
      page({
        title: s.seoTitle || `${s.title} | ${site.name}`,
        description: s.description || s.summary,
        path: `/hizmetler/${s.slug}/`,
        body: sbody,
        crumbs: [["Hizmetler", "/hizmetler/"], [s.title]],
        hideCta: Boolean(s.call),
        schema: s.service ? [serviceSchema(s.title, s.description || s.summary, `/hizmetler/${s.slug}/`)] : [],
      })
    );
  }
}

/* ------------------------------------------------------------------ sistem çözümleri */

function kvkkBox() {
  return `<section class="section section--tight">
    <div class="wrap">
      <div class="assure">
        <div class="assure__h">${esc(kvkkAssurance.title)}</div>
        <p>${esc(kvkkAssurance.text)}</p>
        <ul class="checklist">
          ${kvkkAssurance.points.map((x) => `<li>${esc(x)}</li>`).join("\n          ")}
        </ul>
        <p class="assure__link"><a href="/kvkk/">KVKK aydınlatma metni →</a></p>
      </div>
    </div>
  </section>`;
}

function buildSystems() {
  const cards = (list) =>
    list
      .map(
        (s) => `<a class="svc${s.hub ? " svc--wide" : ""}" href="/sistemler/${s.slug}/">
          <span class="svc__num">${esc(s.index)}</span>
          <span class="svc__title">${esc(s.title)}</span>
          <span class="svc__text">${esc(s.description)}</span>
          <span class="svc__more">Paketi incele →</span>
        </a>`
      )
      .join("\n        ");

  const subLinks = systems
    .filter((s) => s.parent && !s.hub)
    .map((s) => `<a href="/sistemler/${s.slug}/">${esc(s.title)}</a>`)
    .join(" · ");

  const hub = `
  <section class="pagehead">
    <div class="wrap">
      <span class="label">Çözüm paketleri</span>
      <h1>${esc(systemsIntro.title)}</h1>
      <p class="lead">${esc(systemsIntro.lead)}</p>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="grid-services">
        ${cards(hubSystems)}
      </div>
      ${subLinks ? `<p class="notice mt-6">Enerji Sürekliliği ayrıntı sayfaları: ${subLinks}</p>` : ""}
    </div>
  </section>

  <section class="section section--alt section--tight">
    <div class="wrap">
      ${sectionHead("Yaklaşım", whyOneHand.title)}
      ${checklist(whyOneHand.items)}
      <p class="prose mt-4">${esc(whyOneHand.closing)}</p>
    </div>
  </section>

  <section class="section section--tight">
    <div class="wrap">
      ${sectionHead("Süreç", howWeWork.title)}
      <ol class="flow">
        ${howWeWork.steps
          .map(
            (n, i) => `<li class="flow__node"><span class="flow__no">${String(i + 1).padStart(2, "0")}</span><span class="flow__t">${esc(n.t)}</span><span class="flow__s">${esc(n.s)}</span></li>`
          )
          .join("\n        ")}
      </ol>
    </div>
  </section>

  <section class="section section--alt section--tight">
    <div class="wrap">
      ${sectionHead("Bakım", maintenance.title, maintenance.text)}
      <div class="index index--links">
        ${maintenance.links
          .map(
            (l) => `<a class="index__row" href="${l.href}"><span class="index__name">${esc(l.label)}</span><span class="index__arrow">→</span></a>`
          )
          .join("\n        ")}
      </div>
    </div>
  </section>

  ${quoteSection(maintenance.tag, { heading: "Bakım sözleşmesi için teklif alın", alt: false })}

  <section class="section section--alt section--tight">
    <div class="wrap prose">
      <h2>Markalar</h2>
      <p class="lead mt-4">${esc(systemsIntro.brands)}</p>
    </div>
  </section>
  ${kvkkBox()}`;

  emit(
    "/sistemler/",
    page({
      title: systemsIntro.seoTitle,
      description: systemsIntro.description,
      path: "/sistemler/",
      body: hub,
      crumbs: [["Sistem Çözümleri"]],
    })
  );

  for (const s of systems) {
    const others = hubSystems.filter((x) => !x.hub && x.slug !== s.slug && x.slug !== s.parent);
    const role = s.role || defaultRole;
    const d = { ...(systemDetails[s.slug] || {}), ...(systemExtras[s.slug] || {}) };

    const body = `
  <section class="pagehead">
    <div class="wrap">
      <span class="label">Sistem Çözümleri ${esc(s.index)} — ${esc(s.title)}</span>
      <h1>${esc(s.pageTitle)}</h1>
    </div>
  </section>

  <section class="section section--tight">
    <div class="wrap">
      <figure class="sysphoto">
        ${picture(`/gorseller/sistemler/${s.photo || s.slug}.jpg`, `alt="${esc(systemPhotos[s.slug] || s.title)}" width="1688" height="1125"`, true)}
        <figcaption>Temsili görsel</figcaption>
      </figure>
    </div>
  </section>

  <section class="section">
    <div class="wrap prose">
      <p class="lead">${esc(s.lead)}</p>
      ${(d.overview || []).map((t) => `<p>${esc(t)}</p>`).join("")}
    </div>
  </section>

  ${
    d.benefits
      ? `<section class="section section--alt section--tight">
    <div class="wrap">
      ${sectionHead("Avantajlar ve konfor", "Size ne sağlar?", benefitsNote)}
      ${specList(d.benefits)}
    </div>
  </section>`
      : ""
  }

  ${
    d.flow
      ? `<section class="section section--tight">
    <div class="wrap">
      ${sectionHead("Çalışma şeması", "Sistem nasıl çalışır?")}
      <ol class="flow">
        ${d.flow
          .map(
            (n, i) => `<li class="flow__node"><span class="flow__no">${String(i + 1).padStart(2, "0")}</span><span class="flow__t">${esc(n.t)}</span><span class="flow__s">${esc(n.s)}</span></li>`
          )
          .join("\n        ")}
      </ol>
    </div>
  </section>`
      : ""
  }

  <section class="section section--alt section--tight">
    <div class="wrap">
      ${sectionHead("Kapsam", "Pakette neler var?")}
      ${checklist(s.items)}
      ${s.note ? `<p class="prose mt-4">${esc(s.note)}</p>` : ""}
    </div>
  </section>

  <section class="section section--tight">
    <div class="wrap">
      ${sectionHead("Kullanım alanları", "Nerelerde kullanılır?")}
      ${checklist(s.areas)}
    </div>
  </section>

  ${(s.extras || [])
    .map(
      (x) => `<section class="section section--alt section--tight">
    <div class="wrap prose">
      <h2>${esc(x.title)}</h2>
      <p class="lead mt-4">${esc(x.text)}</p>
    </div>
  </section>`
    )
    .join("\n")}

  ${
    d.trends
      ? `<section class="section section--alt section--tight">
    <div class="wrap">
      ${sectionHead("Güncel gelişmeler", "Teknolojideki güncel eğilimler", detailNotes.trendsNote)}
      ${specList(d.trends)}
    </div>
  </section>`
      : ""
  }
  ${
    d.scenarios
      ? `<section class="section section--tight">
    <div class="wrap">
      ${sectionHead("Örnek uygulamalar", "Nasıl kullanılabilir?", detailNotes.scenariosNote)}
      ${specList(d.scenarios)}
    </div>
  </section>`
      : ""
  }

  <section class="section section--alt section--tight">
    <div class="wrap">
      ${sectionHead("MBO'nun rolü", "Süreçte neleri üstleniyoruz?")}
      ${checklist(role)}
      ${s.noBrands ? "" : `<p class="prose mt-4">${esc(systemsIntro.brands)}</p>`}
    </div>
  </section>
  ${
    s.links && s.links.length
      ? `
  <section class="section section--tight">
    <div class="wrap">
      ${sectionHead("İlgili içerik", "Daha fazla bilgi")}
      <div class="index index--links">
        ${s.links
          .map(
            (l) => `<a class="index__row" href="${l.href}"><span class="index__name">${esc(l.label)}</span><span class="index__arrow">→</span></a>`
          )
          .join("\n        ")}
      </div>
    </div>
  </section>`
      : ""
  }

  ${
    d.faq
      ? `<section class="section section--tight">
    <div class="wrap">
      ${sectionHead("Sık sorulanlar", "Merak edilenler")}
      <div class="faq">
        ${d.faq
          .map((f) => `<details class="faq__item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`)
          .join("\n        ")}
      </div>
    </div>
  </section>`
      : ""
  }

  ${s.kvkk ? kvkkBox() : ""}

  ${quoteSection(s.title, { noun: " paketi" })}

  <section class="section section--tight">
    <div class="wrap">
      ${sectionHead("Diğer", "Diğer çözüm paketleri")}
      <div class="grid-services">
        ${cards(others)}
      </div>
    </div>
  </section>`;

    emit(
      `/sistemler/${s.slug}/`,
      page({
        title: s.seoTitle || `${s.pageTitle} | ${site.name}`,
        description: s.description,
        path: `/sistemler/${s.slug}/`,
        body,
        hideCta: true,
        crumbs: [["Sistem Çözümleri", "/sistemler/"], [s.title]],
        schema: [serviceSchema(s.title, s.description, `/sistemler/${s.slug}/`)],

      })
    );
  }
}

/* ------------------------------------------------------------------ kvkk */

function buildKvkk() {
  const body = `
  <section class="pagehead">
    <div class="wrap">
      <span class="label">Gizlilik</span>
      <h1>${esc(kvkk.title)}</h1>
      <p class="lead">${esc(kvkk.lead)}</p>
    </div>
  </section>

  <section class="section">
    <div class="wrap prose">
      ${kvkk.sections
        .map((x) => `<h2>${esc(x.heading)}</h2>\n      ${x.paragraphs.map((t) => `<p>${esc(t)}</p>`).join("\n      ")}`)
        .join("\n      ")}
    </div>
  </section>`;

  emit(
    "/kvkk/",
    page({
      title: `${kvkk.title} | ${site.name}`,
      description: "MBO Yapı Sistem iletişim ve teklif formlarında işlenen kişisel verilere ilişkin aydınlatma metni.",
      path: "/kvkk/",
      body,
      hideCta: true,
      crumbs: [["KVKK Aydınlatma Metni"]],
    })
  );
}

/* ------------------------------------------------------------------ projeler */

function buildProjects() {
  const kinds = [...new Set(projects.map((p) => p.kind))];
  const mboProjects = projects.filter((p) => !teamProjectSlugs.includes(p.slug));
  const teamProjects = projects.filter((p) => teamProjectSlugs.includes(p.slug));
  const projectList = (list) => `<div class="index">
        <div class="index__head">
          <span>No</span><span>Proje</span><span>Tür</span><span>Üstlenilen görev</span><span></span>
        </div>
        ${list.map(projectRow).join("\n        ")}
      </div>`;

  const body = `
  <section class="pagehead">
    <div class="wrap">
      <span class="label">Referanslar</span>
      <h1>Projeler</h1>
      <p class="lead">AVM ve karma kullanım projelerinden finans merkezlerine, otellerden endüstriyel tesislere uzanan işler; ilk bölümde MBO projeleri, ikinci bölümde ekibimizin önceki görevlerinde yer aldığı projeler.</p>
      <div class="dossier">
        <div class="dossier__cell">
          <div class="dossier__k">Proje türleri</div>
          <div class="dossier__v">${esc(kinds.join(" · "))}</div>
        </div>
        <div class="dossier__cell">
          <div class="dossier__k">Çalışılan standartlar</div>
          <div class="dossier__v">${esc(site.standards.join(" · "))}</div>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      ${sectionHead("01", "MBO projeleri")}
      ${projectList(mboProjects)}
    </div>
  </section>

  <section class="section section--alt">
    <div class="wrap">
      ${sectionHead("02", "Ekibimizin önceki görevlerinde yer aldığı projeler")}
      ${projectList(teamProjects)}
    </div>
  </section>`;

  emit(
    "/projeler/",
    page({
      title: `Projeler | Referans Listesi | ${site.name}`,
      description:
        "İFM VakıfBank, İFM Ziraat Bankası ve Address Hotel İstanbul projelerimiz; Metropol İstanbul, Zorlu Center ve Emaar Square'de görev almış mühendislik kadromuz.",
      path: "/projeler/",
      body,
      crumbs: [["Projeler"]],
    })
  );

  for (const p of projects) {
    const idx = projects.indexOf(p);
    const next = projects[(idx + 1) % projects.length];

    const pbody = `
  <section class="pagehead">
    <div class="wrap">
      <span class="label">Referans ${esc(p.index)} — ${esc(p.kind)}</span>
      <h1>${esc(p.name)}</h1>
      <p class="lead">${esc(p.subtitle)}</p>
      <div class="dossier">
        <div class="dossier__cell">
          <div class="dossier__k">Proje türü</div>
          <div class="dossier__v">${esc(p.kind)}</div>
        </div>
        <div class="dossier__cell">
          <div class="dossier__k">Üstlenilen görev</div>
          <div class="dossier__v">${esc(p.role)}</div>
        </div>
        <div class="dossier__cell">
          <div class="dossier__k">Referans no</div>
          <div class="dossier__v"><span class="num">${esc(p.index)}</span> / ${projects.length}</div>
        </div>
      </div>
    </div>
  </section>

  ${
    projectImages[p.slug]
      ? `<section class="section section--tight">
    <div class="wrap">
      ${plate(p, { w: 1400, h: 700, no: `Şekil ${p.index}`, eager: true })}
    </div>
  </section>`
      : ""
  }

  <section class="section${projectImages[p.slug] ? " section--tight" : ""}">
    <div class="wrap prose">
      ${p.body.map((t) => `<p>${esc(t)}</p>`).join("\n      ")}
    </div>
  </section>

  ${
    p.scope.length || p.systems.length
      ? `<section class="section section--alt section--tight">
    <div class="wrap">
      ${sectionHead("Kapsam", "Projede üstlendiğimiz işler")}
      <div class="cols-2">
        <div>
          <div class="colhead">Yürütülen süreçler</div>
          ${checklist(p.scope)}
        </div>
        ${p.systems.length ? `<div>
          <div class="colhead">İlgili sistemler</div>
          ${checklist(p.systems)}
        </div>` : ""}
      </div>
    </div>
  </section>`
      : ""
  }

  <section class="section section--tight">
    <div class="wrap">
      ${sectionHead("Sıradaki", "Diğer referanslar")}
      <div class="index">
        ${projectRow(next)}
      </div>
      <div class="mt-6"><a class="btn btn--ghost" href="/projeler/">Tüm referans listesi</a></div>
    </div>
  </section>`;

    emit(
      `/projeler/${p.slug}/`,
      page({
        title: p.seoTitle || `${p.name} — ${p.subtitle} | ${site.name}`,
        description: p.description || p.summary,
        path: `/projeler/${p.slug}/`,
        body: pbody,
        crumbs: [["Projeler", "/projeler/"], [p.name]],
      })
    );
  }
}

/* ------------------------------------------------------------------ hakkımızda */

function buildAbout() {
  const body = `
  <section class="pagehead">
    <div class="wrap">
      <span class="label">Kurumsal</span>
      <h1>${esc(about.title)}</h1>
      <p class="lead">${esc(about.sections[0].paragraphs[0])}</p>
    </div>
  </section>

  <section class="section">
    <div class="wrap prose">
      ${about.sections[0].paragraphs
        .slice(1)
        .map((t) => `<p>${esc(t)}</p>`)
        .join("\n      ")}
    </div>
  </section>

  <section class="section section--alt section--tight">
    <div class="wrap">
      ${sectionHead("01", about.values.heading)}
      ${specList(about.values.items)}
    </div>
  </section>

  <section class="section section--tight">
    <div class="wrap">
      ${sectionHead("02", about.why.heading)}
      ${specList(about.why.items)}
    </div>
  </section>

  <section class="section section--alt section--tight">
    <div class="wrap prose">
      <span class="label">03</span>
      <h2 class="mt-4">${esc(about.vision.heading)}</h2>
      <p class="lead mt-4">${esc(about.vision.text)}</p>
    </div>
  </section>`;

  emit(
    "/hakkimizda/",
    page({
      title: `Hakkımızda | ${site.name}`,
      description:
        "AVM, otel, ofis ve endüstriyel tesislerde elektrik, mekanik ve zayıf akım sistemleri: tasarım, uygulama, devreye alma ve bakım. MBO Yapı Sistem hakkında.",
      path: "/hakkimizda/",
      body,
      crumbs: [["Hakkımızda"]],
    })
  );
}

/* ------------------------------------------------------------------ iletişim */

/* ------------------------------------------------------------------ talep formu */

// Form iki sayfada da kullanılıyor: iletişimde ikincil, keşif sayfasında asıl iş.
function requestForm(konu) {
  return `
        <form class="form" id="kesifForm" method="POST" action="https://formspree.io/f/mkjgwblv" accept-charset="UTF-8">
          <input type="hidden" name="_subject" value="${esc(konu)}">
          <input type="hidden" name="_language" value="tr">
          <p class="hpot" aria-hidden="true"><label>Bu alanı boş bırakın<input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label></p>
          <div class="form__row">
            <div class="field">
              <label for="ad">Ad</label>
              <input id="ad" name="ad" type="text" required autocomplete="given-name">
            </div>
            <div class="field">
              <label for="soyad">Soyad</label>
              <input id="soyad" name="soyad" type="text" required autocomplete="family-name">
            </div>
          </div>
          <div class="form__row">
            <div class="field">
              <label for="eposta">E-posta</label>
              <input id="eposta" name="email" type="email" required autocomplete="email">
            </div>
            <div class="field">
              <label for="telefon">Telefon</label>
              <input id="telefon" name="telefon" type="tel" autocomplete="tel">
            </div>
          </div>
          <div class="field">
            <label for="hizmet">İhtiyaç duyulan hizmet</label>
            <select id="hizmet" name="hizmet">
              <option value="">Seçiniz</option>
              ${contact.serviceOptions.map((o) => `<option>${esc(o)}</option>`).join("\n              ")}
            </select>
          </div>
          <div class="field">
            <label for="mesaj">Mesajınız / proje detayı</label>
            <textarea id="mesaj" name="mesaj" required></textarea>
          </div>
          <div class="field field--check">
            <label for="wa">
              <input id="wa" name="whatsapp_ok" type="checkbox" value="Evet, WhatsApp'tan dönülebilir">
              <span>WhatsApp'tan dönebilirsiniz — acil talepler için en hızlısı budur.</span>
            </label>
          </div>
          <div class="field field--check">
            <label for="kvkk">
              <input id="kvkk" name="kvkk_onay" type="checkbox" value="Aydınlatma metnini okudum" required>
              <span><a href="/kvkk/" target="_blank" rel="noopener">KVKK aydınlatma metnini</a> okudum.</span>
            </label>
          </div>
          <div class="form__send">
            <button class="btn" type="submit" id="kesifGonder">Gönder</button>
            <p class="form__state" id="kesifDurum" role="status" aria-live="polite" hidden></p>
          </div>
        </form>
        <script>
        (function () {
          var f = document.getElementById("kesifForm");
          var d = document.getElementById("kesifDurum");
          var b = document.getElementById("kesifGonder");
          if (!f || !d || !b || !window.fetch) return;   // fetch yoksa form normal şekilde gönderilir
          f.addEventListener("submit", function (e) {
            e.preventDefault();
            b.disabled = true;
            var eski = b.textContent;
            b.textContent = "Gönderiliyor…";
            d.hidden = true;
            d.className = "form__state";
            var veri = new FormData(f);
            // Bal küpü alanı: botlar doldurur, insanlar görmez. Tarayıcı otomatik
            // doldurma bunu yanlışlıkla doldurabildiği için kontrolü burada
            // yapıyoruz ve alanı Formspree'ye hiç göndermiyoruz — böylece gerçek
            // bir talep yanlışlıkla spam sayılıp sessizce kaybolmuyor.
            var tuzak = String(veri.get("_gotcha") || "").trim();
            veri.delete("_gotcha");
            if (tuzak) {
              f.reset();
              d.innerHTML = '<strong>Talebiniz bize ulaştı. ✓</strong> Size 1 iş günü içinde dönüş yapacağız.';
              d.className = "form__state form__state--ok";
              d.hidden = false;
              b.textContent = eski;
              b.disabled = false;
              return;
            }
            fetch(f.action, {
              method: "POST",
              body: veri,
              headers: { Accept: "application/json" }
            }).then(function (r) {
              if (!r.ok) throw new Error(r.status);
              f.reset();
              d.innerHTML = '<strong>Talebiniz bize ulaştı. ✓</strong> Size 1 iş günü içinde dönüş yapacağız. Acil bir işse WhatsApp’tan da yazabilirsiniz.';
              d.className = "form__state form__state--ok";
              d.hidden = false;
              b.textContent = eski;
            }).catch(function () {
              d.innerHTML = 'Mesaj gönderilemedi. Lütfen tekrar deneyin ya da doğrudan ' +
                '<a href="mailto:${site.contact.email}">${site.contact.email}</a> adresine yazın.';
              d.className = "form__state form__state--err";
              d.hidden = false;
              b.textContent = eski;
            }).then(function () { b.disabled = false; });
          });
        })();
        </script>`;
}

/* ------------------------------------------------------------------ keşif iste */

function buildRequest() {
  const c = site.contact;

  const cards = services
    .map((s) => {
      const img = serviceImages[s.slug];
      const shot = img
        ? `<span class="scard__shot">${picture(img.local, `alt="${esc(img.alt)}" width="720" height="480"`)}</span>`
        : `<span class="scard__shot scard__shot--plain"><span>${esc(s.index)}</span></span>`;
      return `<a class="scard" href="/hizmetler/${s.slug}/">
            ${shot}
            <span class="scard__body">
              <span class="scard__no">${esc(s.index)}</span>
              <span class="scard__title">${esc(s.title)}</span>
              <span class="scard__text">${esc(s.summary)}</span>
            </span>
          </a>`;
    })
    .join("\n          ");

  const body = `
  <section class="pagehead">
    <div class="wrap">
      <span class="label">Keşif İste</span>
      <h1>Projenizi birlikte değerlendirelim</h1>
      <p class="lead">${esc(contact.formIntro)}</p>
    </div>
  </section>

  <section class="section">
    <div class="wrap request-grid">
      <div>
        <div class="colhead">Keşif ve teklif talebi</div>
        ${requestForm("mboyapi.com — keşif / teklif talebi")}
      </div>

      <aside class="request-aside">
        <div class="colhead">Yazmayı tercih ederseniz</div>
        <div class="channels">
          <a class="channel channel--primary" href="${waLink('Merhaba, mboyapi.com üzerinden keşif talebi için yazıyorum.')}" rel="noopener">
            <span class="channel__tag">WhatsApp · en hızlı yanıt</span>
            <span class="channel__value">${esc(c.phone)}</span>
            <span class="channel__note">Form doldurmak istemiyorsanız doğrudan yazın; mesajınız hazır açılır.</span>
          </a>
          <a class="channel" href="mailto:${c.email}">
            <span class="channel__tag">E-posta</span>
            <span class="channel__value">${esc(c.email)}</span>
            <span class="channel__note">Proje eki, keşif notu veya çizim gönderecekseniz buradan.</span>
          </a>
        </div>
        <div class="officecard">
          <div class="officecard__name">${esc(site.legalName)}</div>
          <p class="officecard__addr">${esc(c.address)}</p>
          <div class="hours">
            ${c.hours
              .map(
                ([k, v]) =>
                  `<div class="hours__item"><span class="hours__k">${esc(k)}</span><span class="hours__v">${esc(v)}</span></div>`
              )
              .join("\n            ")}
          </div>
        </div>
      </aside>
    </div>
  </section>

  <section class="section section--alt">
    <div class="wrap">
      ${sectionHead(
        "Hizmetler",
        "Hangi başlıkta destek istediğinizden emin değilseniz",
        "Aşağıdaki başlıklara göz atın. Formda “hizmet” alanını boş bırakabilirsiniz — konuyu birlikte netleştiririz."
      )}
      <div class="scards">
          ${cards}
      </div>
    </div>
  </section>`;

  emit(
    "/kesif-iste/",
    page({
      title: `Keşif İste | ${site.name}`,
      description:
        "Projeniz için keşif ve teklif talebi gönderin. Elektrik, mekanik, otomasyon, yangın güvenliği, devreye alma ve bakım başlıklarında MBO Yapı Sistem'e ulaşın.",
      path: "/kesif-iste/",
      body,
      hideCta: true,
      crumbs: [["Keşif İste"]],
    })
  );
}

/* ------------------------------------------------------------------ iletişim */

function buildContact() {
  const c = site.contact;

  const body = `
  <section class="pagehead">
    <div class="wrap">
      <span class="label">İletişim</span>
      <h1>${esc(contact.title)}</h1>
      <p class="lead">${esc(contact.lead)}</p>
    </div>
  </section>

  <section class="section">
    <div class="wrap contact-grid">
      <div>
        <div class="colhead">Doğrudan ulaşın</div>

        <div class="channels">
          <a class="channel channel--primary" href="${waLink('Merhaba, mboyapi.com üzerinden yazıyorum. Şu konuda bilgi almak istiyorum:')}" rel="noopener">
            <span class="channel__tag">WhatsApp · en hızlı yanıt</span>
            <span class="channel__value">${esc(c.phone)}</span>
            <span class="channel__note">Yazın, konuyu birlikte netleştirelim. Mesajınız hazır yazılı açılır.</span>
          </a>
          <a class="channel" href="mailto:${c.email}">
            <span class="channel__tag">E-posta</span>
            <span class="channel__value">${esc(c.email)}</span>
            <span class="channel__note">Dosya, keşif notu veya proje eki göndereceksiniz buradan.</span>
          </a>
        </div>

        <div class="officecard">
          <div class="officecard__name">${esc(site.legalName)}</div>
          <p class="officecard__addr">${esc(c.address)}</p>
          <div class="officecard__line">
            <span class="officecard__k">Telefon</span>
            <span>${esc(c.phone)}</span>
          </div>
          <div class="hours">
            ${c.hours
              .map(
                ([k, v]) =>
                  `<div class="hours__item"><span class="hours__k">${esc(k)}</span><span class="hours__v">${esc(v)}</span></div>`
              )
              .join("\n            ")}
          </div>
        </div>
      </div>

      <div>
        <div class="colhead">Keşif ve teklif talebi</div>
        <a class="askcard" href="/kesif-iste/">
          <span class="askcard__k">Keşif İste</span>
          <span class="askcard__h">Projenizi birlikte değerlendirelim</span>
          <span class="askcard__t">Keşif talebi formunu doldurun; hangi başlıkta destek istediğinizden emin değilseniz hizmetlerimize de aynı sayfadan göz atabilirsiniz.</span>
          <span class="askcard__go">Talep formuna git &rarr;</span>
        </a>
        <p class="prose" style="margin-top:22px;color:var(--ink-2);font-size:15px">
          Acil bir arıza veya duruş söz konusuysa formu beklemeden WhatsApp'tan yazın. Mesai saatleri içinde aynı gün dönmeyi hedefliyoruz; en geç 1 iş günü içinde dönüş yapıyoruz.
        </p>
      </div>
    </div>
  </section>`;

  emit(
    "/iletisim/",
    page({
      title: `İletişim | ${site.name}`,
      description:
        "MBO Yapı Sistem ile iletişime geçin — projeniz, keşif talebiniz veya teknik danışmanlık ihtiyaçlarınız için Ataşehir/İstanbul ofisimize ulaşın.",
      path: "/iletisim/",
      body,
      hideCta: true,
      crumbs: [["İletişim"]],
    })
  );
}

/* ------------------------------------------------------------------ doküman merkezi */

function buildDocuments() {
  const fmtDate = (d) =>
    new Date(d).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });

  const body = `
  <section class="pagehead">
    <div class="wrap">
      <span class="label">Açık kaynak</span>
      <h1>Doküman Merkezi</h1>
      <p class="lead">Sözleşme, şartname ve iş güvenliği şablonlarını ücretsiz paylaşıyoruz. Ayrıca devreye alma formları, kontrol listeleri, seçim rehberleri ve sahadan teknik yazıları burada bulabilirsiniz.</p>
      <div class="dossier dossier--4">
        <div class="dossier__cell">
          <div class="dossier__k">İndirilebilir şablon</div>
          <div class="dossier__v"><span class="num">${templates.length}</span> doküman</div>
        </div>
        <div class="dossier__cell">
          <div class="dossier__k">Saha formu</div>
          <div class="dossier__v"><span class="num">${forms.length}</span> form</div>
        </div>
        <div class="dossier__cell">
          <div class="dossier__k">Seçim rehberi</div>
          <div class="dossier__v"><span class="num">${guides.length}</span> rehber</div>
        </div>
        <div class="dossier__cell">
          <div class="dossier__k">Teknik yazı</div>
          <div class="dossier__v"><span class="num">${articles.length}</span> makale</div>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      ${sectionHead("01 — Şablonlar", "İndirilebilir proje dokümanları", templatesIntro)}
      <div class="docs">
        ${templates
          .map(
            (t) => `<a class="doc" href="${t.url}" target="_blank" rel="noopener">
          <span class="doc__no">${esc(t.no)}</span>
          <span class="doc__body">
            <span class="doc__title">${esc(t.title)}</span>
            <span class="doc__text">${esc(t.text)}</span>
            <span class="doc__file">PDF · ${esc(t.file)}</span>
          </span>
          <span class="doc__dl">İndir ↓</span>
        </a>`
          )
          .join("\n        ")}
      </div>
      <p class="notice mt-6">${esc(templatesDisclaimer)}</p>
    </div>
  </section>

  <section class="section section--alt">
    <div class="wrap">
      ${sectionHead("02 — Saha formları", "Doldurulabilir kontrol formları", "Devreye alma, kabul muayenesi ve periyodik bakım turlarında sahada doldurulmak üzere hazırladığımız formlar. Doğrudan tarayıcıdan yazdırılabilir veya PDF olarak kaydedilebilir.")}
      <div class="docs">
        ${forms
          .map(
            (f) => `<a class="doc" href="/dokuman-merkezi/formlar/${f.slug}/">
          <span class="doc__no">${esc(f.code.replace("MBO-F-", ""))}</span>
          <span class="doc__body">
            <span class="doc__title">${esc(f.title)}</span>
            <span class="doc__text">${esc(f.summary)}</span>
            <span class="doc__file">${esc(f.code)} · ${esc(f.rev)} · yazdırılabilir</span>
          </span>
          <span class="doc__dl">Aç →</span>
        </a>`
          )
          .join("\n        ")}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      ${sectionHead("03 — Rehberler", "Seçim rehberleri ve kontrol listeleri", guidesIntro)}
      ${guideCategories
        .map(
          (c) => `<h3 class="guidecat">${esc(c.title)}</h3>
      <div class="index index--guide">
        ${c.nos
          .map((n) => guides.find((g) => g.no === n))
          .map(
            (g) => `<a class="index__row" href="/dokuman-merkezi/${g.slug}/">
          <span class="index__num">${String(g.no).padStart(2, "0")}</span>
          <span class="index__name">${esc(g.title)}<span class="index__sub">${esc(g.description)}</span></span>
          <span class="index__arrow">→</span>
        </a>`
          )
          .join("\n        ")}
      </div>`
        )
        .join("\n      ")}
    </div>
  </section>

  <section class="section section--alt">
    <div class="wrap">
      ${sectionHead("04 — Teknik yazılar", "Sahadan notlar")}
      <div class="index">
        ${articles
          .map(
            (a, i) => `<a class="index__row" href="/dokuman-merkezi/${a.slug}/">
          <span class="index__num">${String(i + 1).padStart(2, "0")}</span>
          <span class="index__name">${esc(a.title)}<span class="index__sub">${esc(a.summary)}</span></span>
          <span class="index__kind">${esc(a.topic)}</span>
          <span class="index__role">${esc(fmtDate(a.date))}</span>
          <span class="index__arrow">→</span>
        </a>`
          )
          .join("\n        ")}
      </div>
    </div>
  </section>`;

  emit(
    "/dokuman-merkezi/",
    page({
      title: "Doküman Merkezi: Şablonlar, Formlar ve Rehberler – MBO",
      description:
        "Proje şablonları, kontrol listeleri ve seçim rehberleri: pano, otomasyon, aydınlatma, enerji, mekanik, zayıf akım, koordinasyon, mutfak, as-built.",
      path: "/dokuman-merkezi/",
      body,
      crumbs: [["Doküman Merkezi"]],
    })
  );

  for (const a of articles) {
    const others = articles.filter((x) => x.slug !== a.slug);
    const abody = `
  <section class="pagehead">
    <div class="wrap">
      <span class="label">${esc(a.topic)} · ${esc(fmtDate(a.date))}</span>
      <h1>${esc(a.title)}</h1>
      <p class="lead">${esc(a.summary)}</p>
      <p class="byline">Yazar: <strong>${esc(guideAuthor)}</strong></p>
    </div>
  </section>

  <section class="section">
    <div class="wrap prose article">
      ${articleBody(a.blocks, (b) => `<p>${esc(b.x)}</p>`)}
      <p class="notice mt-6">Doküman Merkezi'mizde ücretsiz sözleşme, teknik şartname ve iş güvenliği şablonlarını <a href="/dokuman-merkezi/">indirebilirsiniz</a>.</p>
    </div>
  </section>

  <section class="section section--alt section--tight">
    <div class="wrap">
      ${sectionHead("Devamı", "Diğer teknik yazılar")}
      <div class="index">
        ${others
          .map(
            (o, i) => `<a class="index__row" href="/dokuman-merkezi/${o.slug}/">
          <span class="index__num">${String(i + 1).padStart(2, "0")}</span>
          <span class="index__name">${esc(o.title)}<span class="index__sub">${esc(o.summary)}</span></span>
          <span class="index__kind">${esc(o.topic)}</span>
          <span class="index__role">${esc(fmtDate(o.date))}</span>
          <span class="index__arrow">→</span>
        </a>`
          )
          .join("\n        ")}
      </div>
    </div>
  </section>`;

    emit(
      `/dokuman-merkezi/${a.slug}/`,
      page({
        title: a.seoTitle || `${a.title} | ${site.name}`,
        description: a.description || a.summary,
        path: `/dokuman-merkezi/${a.slug}/`,
        body: abody,
        crumbs: [["Doküman Merkezi", "/dokuman-merkezi/"], [a.title]],
        schema: [articleSchema(a.title, a.summary, `/dokuman-merkezi/${a.slug}/`, a.date)],
      })
    );
  }
}


/* ------------------------------------------------------------------ rehberler (doküman 1-26) */

/** Rehber gövdesindeki bir bloğu HTML'e çevirir (blok türleri: content/rehberler.js başlığı). */
function guideBlock(b) {
  if (b.t === "p") return `<p>${rich(b.x)}</p>`;
  if (b.t === "note") return `<p class="notice">${rich(b.x)}</p>`;
  if (b.t === "ul" || b.t === "ol") return `<${b.t}>${b.x.map((i) => `<li>${rich(i)}</li>`).join("")}</${b.t}>`;
  if (b.t === "math") return `<div class="math">${b.x.map((l) => `<div>${rich(l)}</div>`).join("")}</div>`;
  if (b.t === "table") {
    const row = (cells, tag) => `<tr>${cells.map((c) => `<${tag}>${rich(c)}</${tag}>`).join("")}</tr>`;
    return `<div class="tablewrap" tabindex="0"><table class="gtable"><thead>${row(b.head, "th")}</thead><tbody>${b.rows.map((r) => row(r, "td")).join("")}</tbody></table></div>`;
  }
  throw new Error(`rehber bloğu tanınmıyor: ${b.t}`);
}

function buildGuides() {
  for (const g of guides) {
    const path = `/dokuman-merkezi/${g.slug}/`;
    const body = `
  <section class="pagehead">
    <div class="wrap">
      <span class="label">Rehber ${String(g.no).padStart(2, "0")} — ${esc(g.category)}</span>
      <h1>${esc(g.title)}</h1>
      <p class="lead">${rich(g.lead)}</p>
      <p class="byline">Yazar: <strong>${esc(guideAuthor)}</strong></p>
    </div>
  </section>

  <section class="section">
    <div class="wrap prose article">
      ${articleBody(g.blocks, guideBlock, rich)}
    </div>
  </section>

  ${quoteSection(g.tag)}

  <section class="section section--tight">
    <div class="wrap">
      ${sectionHead("İlgili içerik", "Daha fazla bilgi")}
      <div class="index index--links">
        ${g.related
          .map(
            (l) => `<a class="index__row" href="${l.href}"><span class="index__name">${esc(l.label)}</span><span class="index__arrow">→</span></a>`
          )
          .join("\n        ")}
      </div>
      <p class="notice mt-6">Tüm şablonlar, formlar ve rehberler için <a href="/dokuman-merkezi/">Doküman Merkezi</a>'ne bakabilirsiniz.</p>
    </div>
  </section>`;

    emit(
      path,
      page({
        title: g.seoTitle,
        description: g.description,
        path,
        body,
        hideCta: true,
        crumbs: [["Doküman Merkezi", "/dokuman-merkezi/"], [g.title]],
        schema: [articleSchema(g.title, g.description, path, guideDate)],
      })
    );
  }
}

/* ------------------------------------------------------------------ hesaplama araçları */

/** Sayı alanı için data-* denetim öznitelikleri (static/hesaplama.js okur). */
function calcRules(f) {
  return [
    f.min != null ? ` data-min="${f.min}"` : "",
    f.max != null ? ` data-max="${f.max}"` : "",
    f.xmin != null ? ` data-xmin="${f.xmin}"` : "",
    f.optional ? " data-optional" : "",
  ].join("");
}

function calcNumberField(id, key, label, unit, value, rulesAttr, extra = "") {
  return `<div class="field">
            <label for="${id}">${esc(label)}${unit ? ` <span class="calc__unit">${esc(unit)}</span>` : ""}</label>
            <input id="${id}" type="text" inputmode="decimal" autocomplete="off" value="${esc(value)}" data-key="${key}"${rulesAttr}${extra} aria-describedby="${id}-w">
            <p class="calc__warn" id="${id}-w" role="alert" hidden></p>
          </div>`;
}

function calcFields(c) {
  return c.fields
    .map((f) => {
      if (f.type === "select") {
        return `<div class="field">
            <label for="c-${f.key}">${esc(f.label)}</label>
            <select id="c-${f.key}" data-key="${f.key}">${f.options.map((o) => `<option${o === f.def ? " selected" : ""}>${esc(o)}</option>`).join("")}</select>
          </div>`;
      }
      if (f.type === "rows") {
        const rows = [];
        for (let i = 0; i < f.count; i++) {
          const d = f.defaults[i];
          const first = i === 0;
          const adetRules = first ? ` data-min="1" data-max="${f.adetMax}"` : ` data-min="0" data-max="${f.adetMax}" data-optional`;
          rows.push(`<div class="calc__rowset" data-row="${i + 1}">
            ${calcNumberField(`c-${f.key}-a${i + 1}`, `a${i + 1}`, `${i + 1}. satır: adet`, "", d ? d.adet : "", adetRules, " data-adet")}
            <div class="field">
              <label for="c-${f.key}-t${i + 1}">${i + 1}. satır: PoE türü</label>
              <select id="c-${f.key}-t${i + 1}" data-key="t${i + 1}" data-tur>${f.types
                .map((t, k) => `<option value="${t.w == null ? "" : t.w}"${t.w == null ? " data-custom" : ""}${d && d.tur === k ? " selected" : ""}>${esc(t.label)}</option>`)
                .join("")}</select>
            </div>
            <div hidden class="field">
              <label for="c-${f.key}-w${i + 1}">${i + 1}. satır: özel değer <span class="calc__unit">W</span></label>
              <input id="c-${f.key}-w${i + 1}" type="text" inputmode="decimal" autocomplete="off" value="" data-key="w${i + 1}" data-ozel data-min="${f.ozelMin}" data-max="${f.ozelMax}" aria-describedby="c-${f.key}-w${i + 1}-w">
              <p class="calc__warn" id="c-${f.key}-w${i + 1}-w" role="alert" hidden></p>
            </div>
          </div>`);
        }
        return `<fieldset class="calc__group"><legend>${esc(f.legend)}</legend>
          ${rows.join("\n          ")}
        </fieldset>`;
      }
      return calcNumberField(`c-${f.key}`, f.key, f.label, f.unit, f.def, calcRules(f));
    })
    .join("\n          ");
}

function calcOutputs(c) {
  return c.outputs
    .map(
      (o) => `<div><dt>${esc(o.label)}</dt><dd data-out="${o.key}"${o.unit ? ` data-unit="${esc(o.unit)}"` : ""}>—</dd></div>`
    )
    .join("\n          ");
}

function buildCalculators() {
  const email = site.contact.email;

  // Ana sayfa: /hesaplamalar/
  const hubBody = `
  <section class="pagehead">
    <div class="wrap">
      <span class="label">Hesaplamalar</span>
      <h1>${esc(calcHub.title)}</h1>
      <p class="lead">${esc(calcHub.lead)}</p>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="docs">
        ${calcHub.items
          .map(
            ([slug, name, text], i) => `<a class="doc" href="/hesaplamalar/${slug}/">
          <span class="doc__no">${String(i + 1).padStart(2, "0")}</span>
          <span class="doc__body">
            <span class="doc__title">${esc(name)}</span>
            <span class="doc__text">${esc(text.charAt(0).toLocaleUpperCase("tr") + text.slice(1))}</span>
          </span>
          <span class="doc__dl">Aç →</span>
        </a>`
          )
          .join("\n        ")}
      </div>
    </div>
  </section>`;

  emit(
    calcHub.path,
    page({
      title: calcHub.seoTitle,
      description: calcHub.description,
      path: calcHub.path,
      body: hubBody,
      crumbs: [["Hesaplama Araçları"]],
    })
  );

  // Araç sayfaları: /hesaplamalar/<slug>/
  for (const c of calculators) {
    const path = `/hesaplamalar/${c.slug}/`;
    const body = `
  <section class="pagehead">
    <div class="wrap">
      <span class="label">Hesaplama Araçları</span>
      <h1>${esc(c.title)}</h1>
      <p class="lead">${esc(c.intro)}</p>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="calc" data-tool="${c.tool}" data-mail="${esc(email)}" data-subject="${esc(c.subject)}"${c.warnTarget ? ` data-warn="${esc(c.warnTarget)}"` : ""}>
        <form class="calc__form form" novalidate aria-label="${esc(c.title)}">
          <h2 class="calc__h">Girdiler</h2>
          ${calcFields(c)}
          <div class="form__send"><button class="btn" type="submit">${esc(calcShared.calcButton)}</button></div>
        </form>
        <div class="calc__result">
          <h2 class="calc__h">Çıktılar</h2>
          <div class="calc__out" aria-live="polite" aria-atomic="true">
            <dl class="calc__list">
          ${calcOutputs(c)}
            </dl>
            <p class="calc__msg" data-msg hidden></p>
          </div>
          <a class="btn" href="mailto:${esc(email)}?subject=${encodeURIComponent(c.subject)}" data-quote>${esc(calcShared.quoteButton)}</a>
          <p class="calc__quotenote">${esc(calcShared.quoteNote)}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="wrap prose article">
      ${guideBlock({ t: "math", x: c.math })}
      ${c.mathNote ? guideBlock({ t: "p", x: c.mathNote }) : ""}
      <p><strong>Notlar:</strong></p>
      ${guideBlock({ t: "ul", x: c.notes })}
      <p class="notice mt-6">${esc(calcShared.privacy)} ${esc(calcShared.sizing)}</p>
    </div>
  </section>

  <section class="section section--tight">
    <div class="wrap">
      ${sectionHead("İlgili rehber", "Daha fazla bilgi")}
      <div class="index index--links">
        <a class="index__row" href="${c.related.href}"><span class="index__name">${esc(c.related.label)}</span><span class="index__arrow">→</span></a>
      </div>
    </div>
  </section>
  <script src="/hesaplama.js" defer></script>`;

    emit(
      path,
      page({
        title: c.seoTitle,
        description: c.description,
        path,
        body,
        hideCta: true,
        crumbs: [["Hesaplama Araçları", "/hesaplamalar/"], [c.title]],
      })
    );
  }
}

/* ------------------------------------------------------------------ saha formları */

function formBlock(b) {
  if (b.t === "h2") return `<h2>${esc(b.x)}</h2>`;
  if (b.t === "p") return `<p>${esc(b.x)}</p>`;
  if (b.t === "note") return `<p class="notice">${esc(b.x)}</p>`;

  if (b.t === "fields") {
    return `<div class="fields">
        ${b.x
          .map(
            ([k, w]) =>
              `<div class="fld${w === "wide" ? " fld--wide" : ""}"><span class="fld__k">${esc(k)}</span><span class="fld__line"></span></div>`
          )
          .join("\n        ")}
      </div>`;
  }

  if (b.t === "check") {
    return `<ul class="checkitems">
        ${b.x.map((i) => `<li><span>${esc(i)}</span></li>`).join("\n        ")}
      </ul>`;
  }

  if (b.t === "table") {
    return `<div class="ftable-wrap"><table class="ftable">
        <thead><tr>${b.x.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
        <tbody>
        ${b.x.rows
          .map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`)
          .join("\n        ")}
        </tbody>
      </table></div>`;
  }

  if (b.t === "sign") {
    return `<div class="signs">
        ${b.x
          .map((k) => `<div><div class="sign__line"></div><div class="sign__k">${esc(k)}</div></div>`)
          .join("\n        ")}
      </div>`;
  }
  return "";
}

function buildForms() {
  for (const f of forms) {
    const others = forms.filter((x) => x.slug !== f.slug).slice(0, 3);
    const body = `
  <section class="pagehead">
    <div class="wrap">
      <span class="label">Saha formu · ${esc(f.topic)}</span>
      <h1>${esc(f.title)}</h1>
      <p class="lead">${esc(f.summary)}</p>
    </div>
  </section>

  <section class="section section--tight">
    <div class="wrap">
      <div class="formdoc">
        <div class="formdoc__meta">
          <span>Doküman no <b>${esc(f.code)}</b></span>
          <span>${esc(f.rev)}</span>
          <span>MBO Yapı Sistem</span>
        </div>
        <p style="margin-top:28px">${esc(f.intro)}</p>
        ${f.blocks.map(formBlock).join("\n        ")}
        <div class="printbar">
          <button class="btn" type="button" onclick="window.print()">Formu yazdır</button>
          <span class="printbar__hint">Tarayıcının yazdırma penceresinden \u201cPDF olarak kaydet\u201d seçeneğiyle dosya olarak da alabilirsiniz.</span>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--alt section--tight">
    <div class="wrap">
      ${sectionHead("Diğer", "Diğer saha formları")}
      <div class="docs">
        ${others
          .map(
            (o) => `<a class="doc" href="/dokuman-merkezi/formlar/${o.slug}/">
          <span class="doc__no">${esc(o.code.replace("MBO-F-", ""))}</span>
          <span class="doc__body">
            <span class="doc__title">${esc(o.title)}</span>
            <span class="doc__text">${esc(o.summary)}</span>
            <span class="doc__file">${esc(o.code)} · ${esc(o.rev)}</span>
          </span>
          <span class="doc__dl">Aç →</span>
        </a>`
          )
          .join("\n        ")}
      </div>
    </div>
  </section>`;

    emit(
      `/dokuman-merkezi/formlar/${f.slug}/`,
      page({
        title: f.seoTitle || `${f.title} | ${site.name}`,
        description: f.summary,
        path: `/dokuman-merkezi/formlar/${f.slug}/`,
        body,
        crumbs: [["Doküman Merkezi", "/dokuman-merkezi/"], [f.title]],
      })
    );
  }
}

/* ------------------------------------------------------------------ yan dosyalar */

/* ------------------------------------------------------------------ 404 */

// Olmayan bir adres istendiğinde ziyaretçiyi boş bir hata ekranında bırakmak
// yerine kendi sayfamıza alıyoruz. Arama motorları da bunu doğru okur.
function build404() {
  const body = `
    <section class="band">
      <div class="wrap">
        ${sectionHead("404", "Aradığınız sayfa bulunamadı", "", "h1")}
        <div class="prose">
          <p>
            Bağlantı eskimiş ya da adres yanlış yazılmış olabilir. Sitemiz
            yakın zamanda yenilendi; eski bir bağlantıyı takip ettiyseniz
            aradığınız içerik aşağıdaki başlıklardan birinin altındadır.
          </p>
        </div>
        <ul class="speclist">
          <li><a href="/">Ana sayfa</a></li>
          <li><a href="/hizmetler/">Hizmetler</a> — elektrik, mekanik, otomasyon ve yangın güvenliği başlıkları</li>
          <li><a href="/projeler/">Projeler</a> — görev aldığımız referans işler</li>
          <li><a href="/dokuman-merkezi/">Doküman Merkezi</a> — teknik yazılar, saha formları ve şablonlar</li>
          <li><a href="/kesif-iste/">Keşif İste</a> — proje ve teklif talebi formu</li>
          <li><a href="/iletisim/">İletişim</a> — doğrudan bize ulaşın</li>
        </ul>
      </div>
    </section>`;

  writeFileSync(
    join(OUT, "404.html"),
    page({
      title: "Sayfa bulunamadı — MBO Yapı Sistem",
      description: "Aradığınız sayfa bulunamadı. MBO Yapı Sistem sitesinin ana başlıklarına buradan ulaşabilirsiniz.",
      path: "/404",
      body,
    }),
    "utf8"
  );
}

function buildExtras() {
  const urls = written
    .map(
      (p) =>
        `  <url><loc>${site.domain}${p}</loc><lastmod>${BUILD_DATE}</lastmod><changefreq>monthly</changefreq></url>`
    )
    .join("\n");

  writeFileSync(
    join(OUT, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
    "utf8"
  );

  writeFileSync(
    join(OUT, "robots.txt"),
    `User-agent: *\nAllow: /\n\nSitemap: ${site.domain}/sitemap.xml\n`,
    "utf8"
  );

  // Basit, markaya uygun favicon.
  writeFileSync(
    join(OUT, "favicon.svg"),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="#0C1F2B"/>
  <g fill="none" stroke="#0E9DA9" stroke-width="3.4" stroke-linecap="square">
    <path d="M14 46V20l9 13 9-13v26"/>
    <path d="M40 46V20h7a7 7 0 0 1 0 14h-7"/>
  </g>
</svg>
`,
    "utf8"
  );
}

/* ------------------------------------------------------------------ çalıştır */

function build() {
  if (existsSync(OUT)) rmSync(OUT, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });

  buildHome();
  buildServices();
  buildSystems();
  buildProjects();
  buildAbout();
  buildDocuments();
  buildGuides();
  buildCalculators();
  buildForms();
  buildContact();
  buildRequest();
  buildKvkk();

  build404();

  cpSync(join(ROOT, "static"), OUT, { recursive: true });
  buildExtras();

  console.log(`✓ ${written.length} sayfa üretildi → dist/`);
  for (const p of written) console.log("  " + p);
}

build();
