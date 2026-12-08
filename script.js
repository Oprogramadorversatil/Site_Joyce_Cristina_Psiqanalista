"use strict";

document.documentElement.classList.add("js");

const whatsappUrl =
  "https://wa.me/351927273458?text=Ol%C3%A1%2C%20Joyce%21%20Vim%20pelo%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20o%20atendimento%20psicol%C3%B3gico.";

const articles = [
  {
    slug: "estar-entre-dois-lugares",
    titulo: "Estar entre dois lugares",
    categoria: "Vida no Exterior",
    tempoLeitura: "3 min de leitura",
    resumo:
      "Morar fora pode trazer encontros, descobertas e também a sensação de pertencer a mais de um lugar — ou de ainda procurar onde se sentir em casa.",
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
    conteudoCompleto: [
      "Chegar a um novo país envolve aprender códigos cotidianos, encontrar referências e estabelecer novas relações. Algumas mudanças são visíveis; outras aparecem aos poucos, na forma como cada pessoa percebe a si mesma e o lugar que ocupa.",
      "Nem sempre a adaptação segue uma linha contínua. Há dias de familiaridade e outros em que as diferenças, a saudade ou a distância ficam mais presentes. Essas experiências não indicam, por si só, que alguém esteja a falhar em adaptar-se.",
      "Poder falar sobre o que está acontecendo, sem precisar comparar o próprio percurso ao de outras pessoas, pode ajudar a dar atenção aos sentidos dessa experiência. Cada história tem seu tempo, seus recursos e suas particularidades."
    ]
  },
  {
    slug: "escuta-e-o-tempo-de-cada-pessoa",
    titulo: "A escuta e o tempo de cada pessoa",
    categoria: "Psicanálise",
    tempoLeitura: "2 min de leitura",
    resumo:
      "Uma escuta clínica não oferece respostas prontas: abre espaço para que cada pessoa possa falar e construir sentidos para as próprias questões.",
    conteudoCompleto: [
      "Na Psicanálise, a escuta considera que aquilo que uma pessoa vive tem sentidos próprios e se relaciona com sua história. Por isso, não parte de uma fórmula igual para todas as pessoas nem de respostas antecipadas.",
      "Falar pode permitir que questões antes difíceis de nomear encontrem palavras e novas conexões. Esse processo não precisa seguir um ritmo predeterminado: o tempo e o percurso são singulares.",
      "A relação de trabalho é construída com cuidado e dentro de um enquadre profissional. A escuta não promete resultados específicos, mas oferece um espaço para abordar o que cada pessoa considera importante."
    ]
  },
  {
    slug: "relacoes-limites-e-vinculos",
    titulo: "Relações, limites e vínculos",
    categoria: "Relacionamentos",
    tempoLeitura: "3 min de leitura",
    resumo:
      "Os vínculos fazem parte da vida de diferentes maneiras. Refletir sobre eles pode incluir desejos, limites, conflitos e mudanças.",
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
let activeCategory = "Todos";
let activeArticleSlug = null;
let articleReturnFocus = null;
let privacyReturnFocus = null;

function normalizeText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-PT");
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

  const readButton = document.createElement("button");
  readButton.className = "text-link";
  readButton.type = "button";
  readButton.dataset.readArticle = article.slug;
  readButton.textContent = "Ler texto completo";

  card.append(category, title, summary, readingTime, readButton);
  return card;
}

function renderArticles() {
  if (!articleList || !articleSearch || !articleEmpty) {
    return;
  }

  const searchTerm = normalizeText(articleSearch.value.trim());
  const visibleArticles = articles.filter((article) => {
    const matchesCategory =
      activeCategory === "Todos" || article.categoria === activeCategory;
    const searchableText = normalizeText(
      [
        article.titulo,
        article.categoria,
        article.resumo,
        ...article.conteudoCompleto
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
  articleEmpty.hidden = visibleArticles.length > 0;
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
    return;
  }

  category.textContent = article.categoria;
  title.textContent = article.titulo;
  readingTime.textContent = article.tempoLeitura;

  const paragraphs = document.createDocumentFragment();
  article.conteudoCompleto.forEach((text) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    paragraphs.append(paragraph);
  });
  body.replaceChildren(paragraphs);

  if (copyFeedback) {
    copyFeedback.textContent = "";
  }
}

function showArticle(slug, { updateUrl = false } = {}) {
  const article = articles.find((item) => item.slug === slug);
  if (!article || !articleDialog) {
    return false;
  }

  if (!articleDialog.open) {
    articleReturnFocus = document.activeElement;
  }

  activeArticleSlug = article.slug;
  setArticleContent(article);

  if (updateUrl && window.location.hash !== articleHash(article.slug)) {
    window.history.pushState(
      null,
      "",
      `${window.location.pathname}${window.location.search}${articleHash(article.slug)}`
    );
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

  function setMenuOpen(isOpen) {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"
    );
    navigation.classList.toggle("is-open", isOpen);
  }

  menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuOpen(false);
    }
  });

  document.addEventListener("click", (event) => {
    if (
      menuToggle.getAttribute("aria-expanded") === "true" &&
      event.target instanceof Node &&
      !navigation.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.matchMedia("(min-width: 900px)").matches) {
      setMenuOpen(false);
    }
  });
}

function setupArticles() {
  renderArticles();

  if (articleSearch) {
    articleSearch.addEventListener("input", renderArticles);
  }

  document.querySelectorAll(".filter-button").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category || "Todos";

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
          `${window.location.pathname}${window.location.search}`
        );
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

  window.addEventListener("hashchange", openArticleFromHash);
  window.addEventListener("popstate", openArticleFromHash);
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

  const floatingContact = document.querySelector(".floating-contact");
  const setConsentVisibility = (isVisible) => {
    cookieBanner.hidden = !isVisible;
    if (floatingContact) {
      floatingContact.hidden = isVisible;
    }
  };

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
    .querySelectorAll(".portrait-frame img, .about-portrait-frame img")
    .forEach((image) => {
      const revealFallback = () => {
        image.hidden = true;
        image.style.display = "none";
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

  document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
    link.href = whatsappUrl;
  });
}

setupNavigation();
setupArticles();
setupPrivacyDialog();
setupCookieBanner();
setupFaq();
setupPortraitFallbacks();
setupPageDetails();
