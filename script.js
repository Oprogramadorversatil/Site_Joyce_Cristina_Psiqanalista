"use strict";

document.documentElement.classList.add("js");

const articles = [
  {
    slug: "por-que-evitamos-a-vida",
    titulo: "Por que evitamos a vida?",
    categoria: "Psicanálise",
    tempoLeitura: "Leitura no Substack",
    resumo:
      "Reflexão clínica e psicanalítica sobre as formas como evitamos o encontro com a própria vida, o desejo e os impasses que atravessam o cotidiano.",
    urlSubstack:
      "https://psijoycecristina.substack.com/p/por-que-evitamos-a-vida"
  },
  {
    slug: "estar-entre-dois-lugares",
    titulo: "Estar entre dois lugares",
    categoria: "Vida no Exterior",
    tempoLeitura: "3 min de leitura",
    resumo:
      "Morar fora pode trazer encontros, descobertas e também a sensação de pertencer a mais de um lugar — ou de ainda procurar onde se sentir em casa.",
    urlSubstack: null,
    conteudoCompleto: [
      "Mudar de país é uma experiência que não se resume ao deslocamento geográfico. Há novos hábitos, modos de falar, referências e relações que passam a fazer parte do cotidiano. Ao mesmo tempo, vínculos e lembranças continuam presentes, ainda que a distância transforme a maneira de vivê-los.",
      "Entre o que ficou e o que começa, algumas pessoas reconhecem uma sensação de estar entre dois lugares. Isso não precisa ser entendido como uma contradição a resolver. Pode ser uma experiência singular, que muda com o tempo e ganha sentidos diferentes em cada história.",
      "Na escuta psicanalítica, falar sobre essas experiências pode abrir espaço para reconhecer o que a mudança representa para cada pessoa: as saudades, as escolhas, os vínculos e aquilo que ainda está por construir. Não há uma forma única de se adaptar nem um prazo igual para todos."
    ]
  },
  {
    slug: "adaptacao-cultural-e-o-tempo-de-cada-um",
    titulo: "Adaptação cultural e o tempo de cada um",
    categoria: "Subjetividade",
    tempoLeitura: "3 min de leitura",
    resumo:
      "A adaptação a uma nova cultura não acontece de maneira igual para todas as pessoas. O cotidiano pode revelar sentimentos e questões próprias de cada percurso.",
    urlSubstack: null,
    conteudoCompleto: [
      "Chegar a um novo país envolve aprender códigos cotidianos, encontrar referências e estabelecer novas relações. Algumas mudanças são visíveis; outras aparecem aos poucos, na forma como cada pessoa percebe a si mesma e o lugar que ocupa.",
      "Nem sempre a adaptação segue uma linha contínua. Há dias de familiaridade e outros em que as diferenças, a saudade ou a distância ficam mais presentes. Essas experiências não indicam, por si só, que alguém esteja a falhar em adaptar-se.",
      "Poder falar sobre o que está acontecendo, sem precisar comparar o próprio percurso ao de outras pessoas, pode ajudar a dar atenção aos sentidos dessa experiência. Cada história tem seu tempo, seus recursos e suas particularidades."
    ]
  },
  {
    slug: "relacoes-limites-e-vinculos",
    titulo: "Relações, limites e vínculos",
    categoria: "Relacionamentos",
    tempoLeitura: "3 min de leitura",
    resumo:
      "Os vínculos fazem parte da vida de diferentes maneiras. Refletir sobre eles pode incluir desejos, limites, conflitos e mudanças.",
    urlSubstack: null,
    conteudoCompleto: [
      "As relações ocupam lugares diferentes ao longo da vida. Algumas oferecem proximidade e apoio; outras podem trazer dúvidas, desencontros ou conflitos. Uma mesma relação também pode ser vivida de modos distintos em momentos diferentes.",
      "Falar sobre limites não significa encontrar uma regra universal para todos os vínculos. Pode ser uma maneira de perceber o que cada pessoa deseja, o que lhe causa desconforto e como sua história participa da forma de se relacionar.",
      "Uma escuta cuidadosa pode ajudar a olhar para essas questões sem julgamentos apressados. O que faz sentido para cada pessoa depende de sua experiência, de suas relações e do contexto em que vive."
    ]
  }
];

const articleList = document.getElementById("article-list");
const articleSearch = document.getElementById("article-search");
const articleEmpty = document.getElementById("article-empty");
const articleDialog = document.getElementById("article-dialog");
const privacyDialog = document.getElementById("privacy-dialog");
const cookieBanner = document.getElementById("cookie-banner");
let activeCategory = "todos";
let activeArticleSlug = null;
let articleReturnFocus = null;
let privacyReturnFocus = null;

function normalizeText(value) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function createArticleCard(article) {
  const card = document.createElement("article");
  card.className = "article-card";

  const category = document.createElement("p");
  category.className = "article-card-category";
  category.textContent = article.categoria;

  const title = document.createElement("h3");
  title.textContent = article.titulo;

  const summary = document.createElement("p");
  summary.textContent = article.resumo;

  const readingTime = document.createElement("p");
  readingTime.className = "article-card-meta";
  readingTime.textContent = article.tempoLeitura;

  let readAction;
  if (article.urlSubstack) {
    readAction = document.createElement("a");
    readAction.href = article.urlSubstack;
    readAction.target = "_blank";
    readAction.rel = "noopener noreferrer";
    readAction.setAttribute(
      "aria-label",
      `Ler "${article.titulo}" no Substack (abre em nova aba)`
    );
    readAction.textContent = "Ler no Substack";
  } else {
    readAction = document.createElement("button");
    readAction.type = "button";
    readAction.dataset.readArticle = article.slug;
    readAction.setAttribute("aria-label", `Ler o texto: ${article.titulo}`);
    readAction.textContent = "Ler texto completo";
  }
  readAction.classList.add("text-link");

  card.append(category, title, summary, readingTime, readAction);
  return card;
}

function renderArticles() {
  if (!articleList) {
    return;
  }

  const searchTerm = normalizeText(articleSearch?.value);
  const visibleArticles = articles.filter((article) => {
    const matchesCategory =
      activeCategory === "todos" ||
      normalizeText(article.categoria) === activeCategory;
    const searchableText = normalizeText(
      [
        article.titulo,
        article.categoria,
        article.resumo,
        ...(Array.isArray(article.conteudoCompleto)
          ? article.conteudoCompleto
          : [])
      ].join(" ")
    );

    return matchesCategory && searchableText.includes(searchTerm);
  });

  const fragment = document.createDocumentFragment();
  visibleArticles.forEach((article) => {
    fragment.append(createArticleCard(article));
  });

  articleList.replaceChildren(fragment);
  articleList.setAttribute("aria-busy", "false");
  if (articleEmpty) {
    articleEmpty.hidden = visibleArticles.length > 0;
  }
}

function articleHash(slug) {
  return `#artigo-${slug}`;
}

function setArticleContent(article) {
  const category = document.getElementById("article-dialog-category");
  const title = document.getElementById("article-dialog-title");
  const readingTime = document.getElementById(
    "article-dialog-reading-time"
  );
  const body = document.getElementById("article-dialog-body");
  const copyFeedback = document.getElementById("copy-feedback");

  if (!category || !title || !readingTime || !body) {
    return false;
  }

  category.textContent = article.categoria;
  title.textContent = article.titulo;
  readingTime.textContent = article.tempoLeitura;

  const paragraphs = document.createDocumentFragment();
  (article.conteudoCompleto || []).forEach((text) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    paragraphs.append(paragraph);
  });
  body.replaceChildren(paragraphs);

  if (copyFeedback) {
    copyFeedback.textContent = "";
  }

  return true;
}

function showArticle(slug, { updateUrl = false } = {}) {
  const article = articles.find((item) => item.slug === slug);
  if (!article || !articleDialog || !Array.isArray(article.conteudoCompleto)) {
    return false;
  }

  if (!setArticleContent(article)) {
    return false;
  }

  if (!articleDialog.open) {
    articleReturnFocus = document.activeElement;
  }

  activeArticleSlug = article.slug;

  if (updateUrl && window.location.hash !== articleHash(article.slug)) {
    window.history.pushState(
      null,
      "",
      `${window.location.pathname}${window.location.search}${articleHash(article.slug)}`
    );
    syncPageView();
  }

  if (!articleDialog.open) {
    articleDialog.showModal();
  }

  return true;
}

function closeArticleFromLocation() {
  if (!articleDialog || !articleDialog.open) {
    return;
  }

  articleDialog.close();
}

function openArticleFromHash() {
  const match = window.location.hash.match(/^#artigo-(.+)$/);
  if (match) {
    if (!showArticle(match[1])) {
      closeArticleFromLocation();
    }
    return;
  }

  closeArticleFromLocation();
}

function syncPageView({ scrollToTop = false } = {}) {
  const formationPage = document.getElementById("formacao-e-escritos");
  if (!formationPage) {
    return;
  }

  const hash = window.location.hash;
  const isArticleRoute = /^#artigo-[a-z0-9-]+$/i.test(hash);
  const isKnownArticleRoute =
    isArticleRoute &&
    articles.some((article) => article.slug === hash.slice("#artigo-".length));
  const isFormationPage =
    hash === "#formacao-e-escritos" || isKnownArticleRoute;

  document.body.classList.toggle("is-formation-view", isFormationPage);
  formationPage.setAttribute("aria-hidden", String(!isFormationPage));

  const main = document.querySelector("main");
  if (main) {
    Array.from(main.children).forEach((section) => {
      if (section !== formationPage) {
        section.setAttribute("aria-hidden", String(isFormationPage));
      }
    });
  }

  setNavigationMenuOpen(false);

  if (scrollToTop && hash === "#formacao-e-escritos") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function setupPageNavigation() {
  let previousHash = window.location.hash;

  function handleLocationChange() {
    const currentHash = window.location.hash;
    const shouldScrollToTop =
      currentHash === "#formacao-e-escritos" && currentHash !== previousHash;
    previousHash = currentHash;

    syncPageView({ scrollToTop: shouldScrollToTop });
    openArticleFromHash();
  }

  window.addEventListener("hashchange", handleLocationChange);
  window.addEventListener("popstate", handleLocationChange);

  syncPageView({
    scrollToTop: window.location.hash === "#formacao-e-escritos"
  });
}

function openPrivacyDialog(trigger) {
  if (!privacyDialog || privacyDialog.open) {
    return;
  }

  privacyReturnFocus = trigger || document.activeElement;
  privacyDialog.showModal();
}

function restoreFocus(element) {
  if (element instanceof HTMLElement && element.isConnected) {
    element.focus();
  }
}

function setupNavigation() {
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("primary-navigation");

  if (!menuToggle || !navigation) {
    return;
  }

  menuToggle.addEventListener("click", () => {
    setNavigationMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setNavigationMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setNavigationMenuOpen(false);
    }
  });

  document.addEventListener("click", (event) => {
    if (
      menuToggle.getAttribute("aria-expanded") === "true" &&
      event.target instanceof Node &&
      !navigation.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      setNavigationMenuOpen(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.matchMedia("(min-width: 900px)").matches) {
      setNavigationMenuOpen(false);
    }
  });
}

function setNavigationMenuOpen(isOpen) {
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("primary-navigation");

  if (!menuToggle || !navigation) {
    return;
  }

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"
  );
  navigation.classList.toggle("is-open", isOpen);
}

function setupArticles() {
  renderArticles();

  if (articleSearch) {
    articleSearch.addEventListener("input", renderArticles);
  }

  document.querySelectorAll(".filter-button").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = normalizeText(button.dataset.category || "Todos");

      document.querySelectorAll(".filter-button").forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("is-active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });

      renderArticles();
    });
  });

  if (articleList) {
    articleList.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) {
        return;
      }

      const readButton = event.target.closest("[data-read-article]");
      if (readButton instanceof HTMLButtonElement) {
        showArticle(readButton.dataset.readArticle, { updateUrl: true });
      }
    });
  }

  if (articleDialog) {
    articleDialog.querySelectorAll("[data-close-dialog]").forEach((button) => {
      button.addEventListener("click", () => articleDialog.close());
    });

    articleDialog.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        articleDialog.close();
      }
    });

    articleDialog.addEventListener("click", (event) => {
      if (event.target === articleDialog) {
        articleDialog.close();
      }
    });

    articleDialog.addEventListener("close", () => {
      if (
        activeArticleSlug &&
        window.location.hash === articleHash(activeArticleSlug)
      ) {
        window.history.replaceState(
          null,
          "",
          `${window.location.pathname}${window.location.search}#formacao-e-escritos`
        );
        syncPageView();
      }

      activeArticleSlug = null;
      restoreFocus(articleReturnFocus);
      articleReturnFocus = null;
    });
  }

  const copyButton = document.querySelector("[data-copy-article-link]");
  const copyFeedback = document.getElementById("copy-feedback");
  if (copyButton instanceof HTMLButtonElement && copyFeedback) {
    copyButton.addEventListener("click", async () => {
      if (!activeArticleSlug) {
        copyFeedback.textContent = "Abra um texto antes de copiar o link.";
        return;
      }

      const shareUrl = new URL(
        articleHash(activeArticleSlug),
        window.location.href
      ).href;

      try {
        if (!navigator.clipboard?.writeText) {
          throw new Error("A área de transferência não está disponível.");
        }

        await navigator.clipboard.writeText(shareUrl);
        copyFeedback.textContent = "Link copiado.";
      } catch {
        copyFeedback.textContent =
          "Não foi possível copiar automaticamente. Copie o endereço na barra do navegador.";
      }
    });
  }

  openArticleFromHash();
}

function setupPrivacyDialog() {
  document.querySelectorAll("[data-open-privacy]").forEach((button) => {
    button.addEventListener("click", () => openPrivacyDialog(button));
  });

  if (!privacyDialog) {
    return;
  }

  privacyDialog.querySelectorAll("[data-close-dialog]").forEach((button) => {
    button.addEventListener("click", () => privacyDialog.close());
  });

  privacyDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      privacyDialog.close();
    }
  });

  privacyDialog.addEventListener("click", (event) => {
    if (event.target === privacyDialog) {
      privacyDialog.close();
    }
  });

  privacyDialog.addEventListener("close", () => {
    restoreFocus(privacyReturnFocus);
    privacyReturnFocus = null;
  });
}

function setupCookieBanner() {
  if (!cookieBanner) {
    return;
  }

  const setConsentVisibility = (isVisible) => {
    cookieBanner.hidden = !isVisible;
    updateFloatingContactOffset();
  };

  const updateFloatingContactOffset = () => {
    const rootFontSize = Number.parseFloat(
      window.getComputedStyle(document.documentElement).fontSize
    );
    const gap = Number.isFinite(rootFontSize) ? rootFontSize : 16;
    const offset = cookieBanner.hidden
      ? "0px"
      : `${cookieBanner.getBoundingClientRect().height + gap}px`;

    document.documentElement.style.setProperty(
      "--cookie-banner-offset",
      offset
    );
  };

  window.addEventListener("resize", updateFloatingContactOffset);

  try {
    const savedChoice = window.localStorage.getItem("joyce-privacy-choice");
    setConsentVisibility(savedChoice !== "accepted" && savedChoice !== "rejected");
  } catch (error) {
    setConsentVisibility(true);
    console.error("Não foi possível ler a preferência de privacidade.", error);
  }

  cookieBanner.querySelectorAll("[data-cookie-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      const choice = button.dataset.cookieChoice;
      const status = document.createElement("p");
      status.className = "cookie-storage-error";
      status.setAttribute("role", "status");

      try {
        if (choice !== "accepted" && choice !== "rejected") {
          throw new Error("Opção de privacidade desconhecida.");
        }

        window.localStorage.setItem("joyce-privacy-choice", choice);
        setConsentVisibility(false);
      } catch (error) {
        status.textContent =
          "Não foi possível guardar a sua escolha neste navegador. O aviso continuará visível.";
        const previousStatus = cookieBanner.querySelector(
          ".cookie-storage-error"
        );
        previousStatus?.remove();
        cookieBanner.querySelector(".cookie-copy")?.append(status);
        updateFloatingContactOffset();
        console.error("Não foi possível guardar a preferência de privacidade.", error);
      }
    });
  });
}

function setupFaq() {
  document.querySelectorAll(".faq-item").forEach((item) => {
    const summary = item.querySelector("summary");
    if (!summary) {
      return;
    }

    summary.setAttribute("aria-expanded", String(item.open));
    item.addEventListener("toggle", () => {
      if (item.open) {
        document.querySelectorAll(".faq-item").forEach((otherItem) => {
          if (otherItem !== item) {
            otherItem.open = false;
          }
        });
      }

      summary.setAttribute("aria-expanded", String(item.open));
    });
  });
}

function setupPortraitFallbacks() {
  document
    .querySelectorAll(
      ".brand img, .portrait-frame img, .about-portrait-frame img"
    )
    .forEach((image) => {
      const revealFallback = () => {
        image.hidden = true;
        image.style.display = "none";

        const fallback = image.nextElementSibling;
        if (fallback instanceof HTMLElement && fallback.matches(".brand-name")) {
          fallback.hidden = false;
        }
      };

      image.addEventListener("error", revealFallback, { once: true });

      if (image.complete && image.naturalWidth === 0) {
        revealFallback();
      }
    });
}

function setupPageDetails() {
  const year = document.getElementById("current-year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
}

setupPageNavigation();
setupNavigation();
setupArticles();
setupPrivacyDialog();
setupCookieBanner();
setupFaq();
setupPortraitFallbacks();
setupPageDetails();
