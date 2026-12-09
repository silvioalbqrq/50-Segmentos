function semAcento(s) {
  return (s || "").toString().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function renderSectors(list = setores) {
  const grid = document.getElementById("sectorsGrid");
  if (!grid) return;
  const count = document.getElementById("sectorCount");
  if (count) count.textContent = list.length + (list.length === 1 ? " setor" : " setores");
  grid.innerHTML = list.map(s => `
    <a href="setores/setor-${String(s.id).padStart(2,"0")}.html" class="sector-card" data-cat="${s.cat}">
      <span class="sector-number">Setor ${String(s.id).padStart(2,"0")}</span>
      <h3>${s.nome}</h3>
      <p>${s.resumo}</p>
      <span class="tag">${s.tag}</span>
    </a>`).join("");
}
function filterSectors() {
  const q = semAcento((document.getElementById("searchInput").value || "").trim());
  renderSectors(setores.filter(s =>
    !q || semAcento(s.nome).includes(q) || semAcento(s.resumo).includes(q) || semAcento(s.tag).includes(q)
  ));
}
function filterCategory(cat, el) {
  document.querySelectorAll(".filter-btn").forEach(b => {
    b.classList.remove("active");
    b.setAttribute("aria-pressed", String(b === el));
  });
  if (el) el.classList.add("active");
  renderSectors(cat === "all" ? setores : setores.filter(s => s.cat === cat));
}
document.addEventListener("DOMContentLoaded", () => {
  renderSectors();
  const search = document.getElementById("searchInput");
  if (search) search.addEventListener("input", filterSectors);
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => filterCategory(btn.dataset.cat || "all", btn));
  });
});
