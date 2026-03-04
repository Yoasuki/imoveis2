document.addEventListener("DOMContentLoaded", () => {
  // Ano no footer
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Reveal seguro
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealEls.forEach((el) => observer.observe(el));
  } else {
    // fallback
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  // Filtros dos imóveis
  const fTipo = document.getElementById("fTipo");
  const fStatus = document.getElementById("fStatus");
  const fCidade = document.getElementById("fCidade");
  const btnLimpar = document.getElementById("btnLimpar");
  const cards = document.querySelectorAll(".imovelCard");

  function aplicarFiltros() {
    if (!cards.length) return;

    const tipo = fTipo ? fTipo.value : "all";
    const status = fStatus ? fStatus.value : "all";
    const cidade = fCidade ? fCidade.value : "all";

    cards.forEach((card) => {
      const matchTipo = tipo === "all" || card.dataset.tipo === tipo;
      const matchStatus = status === "all" || card.dataset.status === status;
      const matchCidade = cidade === "all" || card.dataset.cidade === cidade;

      if (matchTipo && matchStatus && matchCidade) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });
  }

  if (fTipo) fTipo.addEventListener("change", aplicarFiltros);
  if (fStatus) fStatus.addEventListener("change", aplicarFiltros);
  if (fCidade) fCidade.addEventListener("change", aplicarFiltros);

  if (btnLimpar) {
    btnLimpar.addEventListener("click", () => {
      if (fTipo) fTipo.value = "all";
      if (fStatus) fStatus.value = "all";
      if (fCidade) fCidade.value = "all";
      aplicarFiltros();
    });
  }

  aplicarFiltros();
});