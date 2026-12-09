// Integridade do 50-Segmentos: catalogo de setores, paginas resumo/completo e estrutura.
// Rodar com `node --test test/`. Sem dependências.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const raiz = new URL('../', import.meta.url);
const ler = (p) => readFileSync(new URL(p, raiz), 'utf8');

const ctx = vm.createContext({ window: {}, console });
ctx.window = ctx;
vm.runInContext(ler('js/setores.js'), ctx, { filename: 'setores.js' });
const setores = vm.runInContext('setores', ctx);

test('catalogo tem 53 setores com ids sequenciais e categorias validas', () => {
  assert.equal(setores.length, 53);
  assert.deepEqual([...setores.map((s) => s.id)], Array.from({ length: 53 }, (_, i) => i + 1));
  const cats = new Set(['comercio', 'servicos', 'industria', 'saude', 'agro']);
  assert.ok(setores.every((s) => cats.has(s.cat) && s.nome && s.resumo && s.tag));
});

test('toda pagina-resumo e todo capitulo completo existem e se linkam', () => {
  for (const s of setores) {
    const id2 = String(s.id).padStart(2, '0');
    const resumo = `setores/setor-${id2}.html`;
    const completo = `setores/setor_${id2}.html`;
    assert.ok(existsSync(new URL(resumo, raiz)), resumo);
    assert.ok(existsSync(new URL(completo, raiz)), completo);
    assert.ok(ler(resumo).includes(`setor_${id2}.html`), `${resumo} deve linkar o capitulo completo`);
  }
});

test('nenhuma pagina carrega protect.js (sem bloqueio de clique direito/devtools)', () => {
  const { globSync } = { globSync: null };
  void globSync;
  const index = ler('index.html');
  assert.ok(!index.includes('protect.js'));
  assert.ok(!existsSync(new URL('js/protect.js', raiz)), 'protect.js deve ter sido removido');
});

test('index acessivel: skip, label, aria-pressed e contador vivo', () => {
  const index = ler('index.html');
  const app = ler('js/app.js');
  assert.ok(index.includes('class="skip"') && index.includes('id="conteudo" tabindex="-1"'));
  assert.ok(index.includes('for="searchInput"'));
  assert.ok((index.match(/aria-pressed=/g) || []).length >= 6);
  assert.ok(index.includes('id="sectorCount" aria-live="polite"') || index.includes('aria-live="polite"'));
  assert.ok(app.includes('addEventListener("input", filterSectors)'));
  assert.ok(app.includes('data-cat'));
});
