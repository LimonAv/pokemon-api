const form = document.getElementById('search-form');
const input = document.getElementById('search-input');
const statusEl = document.getElementById('status');
const cardContainer = document.getElementById('card-container');
const historyList = document.getElementById('history-list');

const API_BASE = 'https://pokeapi.co/api/v2/pokemon';
const MAX_HISTORY = 8;

// Historial en memoria (se pierde al recargar la página, por diseño)
let searchHistory = [];

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const query = input.value.trim().toLowerCase();

  if (!query) {
    showStatus('Escribe el nombre de tu Pokémon favorito.', true);
    return;
  }

  buscarPokemon(query);
});

async function buscarPokemon(nombre) {
  showStatus(`Buscando a ${nombre}...`, false);
  cardContainer.innerHTML = '';

  try {
    const response = await fetch(`${API_BASE}/${nombre}`);

    if (!response.ok) {
      throw new Error('No encontrado');
    }

    const data = await response.json();
    renderCard(data);
    showStatus('', false);
    addToHistory(data.name);
  } catch (error) {
    showStatus(`No se encontró ningún Pokémon llamado "${nombre}". Intenta de nuevo.`, true);
  }
}

function addToHistory(nombre) {
  searchHistory = searchHistory.filter((item) => item !== nombre);
  searchHistory.unshift(nombre);
  searchHistory = searchHistory.slice(0, MAX_HISTORY);
  renderHistory();
}

function renderHistory() {
  if (searchHistory.length === 0) {
    historyList.innerHTML = '<li class="history-empty">Aún no hay búsquedas.</li>';
    return;
  }

  historyList.innerHTML = searchHistory
    .map((nombre) => `<li><button type="button" class="history-item" data-name="${nombre}">${nombre}</button></li>`)
    .join('');

  historyList.querySelectorAll('.history-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      input.value = btn.dataset.name;
      buscarPokemon(btn.dataset.name);
    });
  });
}

// Nombres de stat en español para la barra de la pestaña Resumen
const STAT_LABELS = {
  hp: 'HP',
  attack: 'Ataque',
  defense: 'Defensa',
  'special-attack': 'Atq. Esp.',
  'special-defense': 'Def. Esp.',
  speed: 'Velocidad'
};

function renderCard(pokemon) {
  const sprite = pokemon.sprites?.front_default || '';
  const spriteShiny = pokemon.sprites?.front_shiny || '';
  const spriteBack = pokemon.sprites?.back_default || '';

  const types = pokemon.types
    .map((t) => `<span class="badge badge--type-${t.type.name}">${t.type.name}</span>`)
    .join('');

  const forms = pokemon.forms
    .map((f) => `<li>${f.name}</li>`)
    .join('');

  const statsBars = pokemon.stats
    .map((s) => {
      const label = STAT_LABELS[s.stat.name] || s.stat.name;
      const pct = Math.min(100, Math.round((s.base_stat / 200) * 100));
      return `
        <div class="stat-row">
          <span class="stat-row__label">${label}</span>
          <div class="stat-row__bar"><div class="stat-row__fill" style="width:${pct}%"></div></div>
          <span class="stat-row__value">${s.base_stat}</span>
        </div>
      `;
    })
    .join('');

  const abilitiesList = pokemon.abilities
    .map((a) => `
      <li class="ability-item">
        <span class="ability-item__name">${a.ability.name}</span>
        ${a.is_hidden ? '<span class="badge badge--hidden">oculta</span>' : ''}
        <span class="ability-item__slot">slot ${a.slot}</span>
      </li>
    `)
    .join('');

  const movesList = pokemon.moves
    .map((m) => `<li class="move-item">${m.move.name}</li>`)
    .join('');

  const cardHTML = `
    <article class="poke-card">
      <div class="poke-card__header">
        ${sprite ? `<img class="poke-card__sprite" src="${sprite}" alt="Sprite de ${pokemon.name}">` : ''}
        <div>
          <span class="poke-card__id">N.º ${String(pokemon.id).padStart(3, '0')}</span>
          <h2 class="poke-card__name">${pokemon.name}</h2>
          <div class="poke-card__types">${types}</div>
        </div>
      </div>

      <div class="tabs" role="tablist">
        <button class="tab-btn is-active" data-tab="resumen" role="tab" aria-selected="true">RESUMEN</button>
        <button class="tab-btn" data-tab="habilidades" role="tab" aria-selected="false">HABILIDADES (${pokemon.abilities.length})</button>
        <button class="tab-btn" data-tab="movimientos" role="tab" aria-selected="false">MOVIMIENTOS (${pokemon.moves.length})</button>
        <button class="tab-btn" data-tab="evolucion" role="tab" aria-selected="false">EVOLUCIÓN</button>
        <button class="tab-btn" data-tab="comparar" role="tab" aria-selected="false">COMPARAR</button>
      </div>

      <div class="tab-panel is-active" data-panel="resumen">
        <div class="poke-card__grid">
          <div>
            <span class="poke-card__stat-label">Base experience</span>
            <span class="poke-card__stat-value">${pokemon.base_experience ?? '—'}</span>
          </div>
          <div>
            <span class="poke-card__stat-label">Height</span>
            <span class="poke-card__stat-value">${pokemon.height}</span>
          </div>
          <div>
            <span class="poke-card__stat-label">Weight</span>
            <span class="poke-card__stat-value">${pokemon.weight}</span>
          </div>
          <div>
            <span class="poke-card__stat-label">ID</span>
            <span class="poke-card__stat-value">${pokemon.id}</span>
          </div>
          <div>
            <span class="poke-card__stat-label">Order</span>
            <span class="poke-card__stat-value">${pokemon.order}</span>
          </div>
          <div>
            <span class="poke-card__stat-label">Forms</span>
            <ul class="poke-card__forms-list">${forms}</ul>
          </div>
        </div>

        <h3 class="section-title">Stats base</h3>
        <div class="stats-block">${statsBars}</div>

        <h3 class="section-title">Debilidades y resistencias</h3>
        <div id="type-matchups" class="type-matchups">
          <div class="evo-status">Calculando matchups de tipo...</div>
        </div>

        <h3 class="section-title">Sprites</h3>
        <div class="sprite-gallery">
          ${sprite ? `<figure><img src="${sprite}" alt="Frente"><figcaption>Frente</figcaption></figure>` : ''}
          ${spriteBack ? `<figure><img src="${spriteBack}" alt="Espalda"><figcaption>Espalda</figcaption></figure>` : ''}
          ${spriteShiny ? `<figure><img src="${spriteShiny}" alt="Shiny"><figcaption>Shiny</figcaption></figure>` : ''}
        </div>
      </div>

      <div class="tab-panel" data-panel="habilidades">
        <ul class="ability-list">${abilitiesList}</ul>
      </div>

      <div class="tab-panel" data-panel="movimientos">
        <ul class="move-list">${movesList}</ul>
      </div>

      <div class="tab-panel" data-panel="evolucion">
        <div class="evo-status">Cargando cadena de evolución...</div>
      </div>

      <div class="tab-panel" data-panel="comparar">
        <form id="compare-form" class="compare-form" autocomplete="off">
          <input
            id="compare-input"
            type="text"
            placeholder="ej. bulbasaur, squirtle..."
            aria-label="Nombre del segundo Pokémon"
          >
          <button type="submit" class="search__btn">VS</button>
        </form>
        <div id="compare-result" class="compare-result"></div>
      </div>
    </article>
  `;

  cardContainer.innerHTML = cardHTML;
  initTabs();
  loadEvolutionChain(pokemon.name);
  initCompareTab(pokemon);
  loadTypeMatchups(pokemon.types.map((t) => t.type.name));
}

function initTabs() {
  const tabButtons = cardContainer.querySelectorAll('.tab-btn');
  const panels = cardContainer.querySelectorAll('.tab-panel');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabButtons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      panels.forEach((p) => p.classList.remove('is-active'));

      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      cardContainer
        .querySelector(`.tab-panel[data-panel="${btn.dataset.tab}"]`)
        .classList.add('is-active');
    });
  });
}

function showStatus(message, isError) {
  statusEl.textContent = message;
  statusEl.classList.toggle('status--error', isError);
}

// =========================================
// CADENA DE EVOLUCIÓN
// =========================================

const SPECIES_BASE = 'https://pokeapi.co/api/v2/pokemon-species';
const spriteCache = new Map(); // nombre -> { id, sprite }

async function loadEvolutionChain(pokemonName) {
  const panel = cardContainer.querySelector('.tab-panel[data-panel="evolucion"]');
  if (!panel) return;

  try {
    const speciesRes = await fetch(`${SPECIES_BASE}/${pokemonName}`);
    if (!speciesRes.ok) throw new Error('species no encontrada');
    const species = await speciesRes.json();

    const chainRes = await fetch(species.evolution_chain.url);
    if (!chainRes.ok) throw new Error('cadena no encontrada');
    const chainData = await chainRes.json();

    const paths = extractEvolutionPaths(chainData.chain);

    // Traer sprite + id de cada Pokémon único que aparece en la cadena
    const uniqueNames = [...new Set(paths.flat().map((n) => n.name))];
    await Promise.all(uniqueNames.map(fetchSpriteInfo));

    renderEvolutionPanel(panel, paths);
  } catch (error) {
    panel.innerHTML = '<div class="evo-status evo-status--error">No se pudo cargar la cadena de evolución.</div>';
  }
}

async function fetchSpriteInfo(name) {
  if (spriteCache.has(name)) return spriteCache.get(name);
  try {
    const res = await fetch(`${API_BASE}/${name}`);
    const data = await res.json();
    const info = { id: data.id, sprite: data.sprites?.front_default || '' };
    spriteCache.set(name, info);
    return info;
  } catch {
    const fallback = { id: '?', sprite: '' };
    spriteCache.set(name, fallback);
    return fallback;
  }
}

// Recorre el árbol de evolución (chain.evolves_to puede ramificarse, ej. Eevee)
// y devuelve una lista de caminos completos desde la base hasta cada hoja.
function extractEvolutionPaths(chainNode, prevPath = []) {
  const entry = {
    name: chainNode.species.name,
    method: describeEvolutionMethod(chainNode.evolution_details)
  };
  const path = [...prevPath, entry];

  if (!chainNode.evolves_to || chainNode.evolves_to.length === 0) {
    return [path];
  }

  return chainNode.evolves_to.flatMap((child) => extractEvolutionPaths(child, path));
}

// Traduce evolution_details (puede tener varias condiciones alternativas) a texto corto
function describeEvolutionMethod(detailsArr) {
  if (!detailsArr || detailsArr.length === 0) return null;
  const d = detailsArr[0];

  if (d.item) return `Piedra: ${d.item.name.replace(/-/g, ' ')}`;
  if (d.min_level) return `Nv. ${d.min_level}`;
  if (d.min_happiness) return 'Felicidad alta';
  if (d.min_affection) return 'Afecto alto';
  if (d.known_move) return `Sabe ${d.known_move.name.replace(/-/g, ' ')}`;
  if (d.known_move_type) return `Mov. tipo ${d.known_move_type.name}`;
  if (d.location) return `En ${d.location.name.replace(/-/g, ' ')}`;
  if (d.held_item) return `Con ${d.held_item.name.replace(/-/g, ' ')}`;
  if (d.time_of_day) return d.time_of_day === 'day' ? 'De día' : 'De noche';

  switch (d.trigger?.name) {
    case 'trade':
      return 'Intercambio';
    case 'use-item':
      return 'Usar objeto';
    case 'shed':
      return 'Espacio libre + Poké Ball';
    case 'level-up':
      return 'Subir de nivel';
    default:
      return d.trigger?.name ? d.trigger.name.replace(/-/g, ' ') : 'Evoluciona';
  }
}

function renderEvolutionPanel(panel, paths) {
  if (paths.length === 1 && paths[0].length === 1) {
    panel.innerHTML = '<div class="evo-status">Este Pokémon no evoluciona.</div>';
    return;
  }

  const rows = paths
    .map((path) => {
      const nodes = path
        .map((step, i) => {
          const info = spriteCache.get(step.name) || {};
          const sprite = info.sprite
            ? `<img src="${info.sprite}" alt="${step.name}">`
            : '<div class="evo-node__placeholder">?</div>';

          const arrow = i === 0
            ? ''
            : `<div class="evo-arrow"><span>➜</span><small>${step.method || ''}</small></div>`;

          return `
            ${arrow}
            <div class="evo-node">
              ${sprite}
              <span class="evo-node__name">${step.name}</span>
            </div>
          `;
        })
        .join('');

      return `<div class="evo-row">${nodes}</div>`;
    })
    .join('');

  panel.innerHTML = `<div class="evo-chain">${rows}</div>`;
}

// =========================================
// COMPARADOR DE 2 POKÉMON
// =========================================

function initCompareTab(currentPokemon) {
  const form = cardContainer.querySelector('#compare-form');
  const input = cardContainer.querySelector('#compare-input');
  const result = cardContainer.querySelector('#compare-result');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const rivalName = input.value.trim().toLowerCase();
    if (!rivalName) return;

    result.innerHTML = '<div class="evo-status">Buscando rival...</div>';

    try {
      const res = await fetch(`${API_BASE}/${rivalName}`);
      if (!res.ok) throw new Error('no encontrado');
      const rival = await res.json();
      renderComparison(result, currentPokemon, rival);
    } catch (error) {
      result.innerHTML = `<div class="evo-status evo-status--error">No se encontró "${rivalName}".</div>`;
    }
  });
}

function renderComparison(container, a, b) {
  const spriteA = a.sprites?.front_default || '';
  const spriteB = b.sprites?.front_default || '';

  const typesA = a.types.map((t) => `<span class="badge badge--type-${t.type.name}">${t.type.name}</span>`).join('');
  const typesB = b.types.map((t) => `<span class="badge badge--type-${t.type.name}">${t.type.name}</span>`).join('');

  const statsA = Object.fromEntries(a.stats.map((s) => [s.stat.name, s.base_stat]));
  const statsB = Object.fromEntries(b.stats.map((s) => [s.stat.name, s.base_stat]));

  const statRows = Object.keys(STAT_LABELS)
    .map((key) => buildCompareRow(STAT_LABELS[key], statsA[key] ?? 0, statsB[key] ?? 0))
    .join('');

  const totalA = a.stats.reduce((sum, s) => sum + s.base_stat, 0);
  const totalB = b.stats.reduce((sum, s) => sum + s.base_stat, 0);

  const extraRows = [
    buildCompareRow('Total', totalA, totalB, 720),
    buildCompareRow('Altura', a.height, b.height, 30),
    buildCompareRow('Peso', a.weight, b.weight, 1000)
  ].join('');

  container.innerHTML = `
    <div class="cmp-header">
      <div class="cmp-side">
        ${spriteA ? `<img src="${spriteA}" alt="${a.name}">` : ''}
        <span class="cmp-side__name">${a.name}</span>
        <div class="cmp-side__types">${typesA}</div>
      </div>
      <span class="cmp-vs">VS</span>
      <div class="cmp-side">
        ${spriteB ? `<img src="${spriteB}" alt="${b.name}">` : ''}
        <span class="cmp-side__name">${b.name}</span>
        <div class="cmp-side__types">${typesB}</div>
      </div>
    </div>

    <h3 class="section-title">Stats base</h3>
    <div class="cmp-stats">${statRows}</div>

    <h3 class="section-title">Generales</h3>
    <div class="cmp-stats">${extraRows}</div>
  `;
}

// Construye una fila comparativa: barra A (izq) vs barra B (der), resaltando quién gana
function buildCompareRow(label, valA, valB, max = 200) {
  const pctA = Math.min(100, Math.round((valA / max) * 100));
  const pctB = Math.min(100, Math.round((valB / max) * 100));
  const aWins = valA > valB;
  const bWins = valB > valA;

  return `
    <div class="cmp-row">
      <span class="cmp-row__val cmp-row__val--a ${aWins ? 'is-winner' : ''}">${valA}</span>
      <div class="cmp-row__bar cmp-row__bar--a"><div class="cmp-row__fill cmp-row__fill--a" style="width:${pctA}%"></div></div>
      <span class="cmp-row__label">${label}</span>
      <div class="cmp-row__bar cmp-row__bar--b"><div class="cmp-row__fill cmp-row__fill--b" style="width:${pctB}%"></div></div>
      <span class="cmp-row__val cmp-row__val--b ${bWins ? 'is-winner' : ''}">${valB}</span>
    </div>
  `;
}

// =========================================
// DEBILIDADES Y RESISTENCIAS POR TIPO
// =========================================

const TYPE_BASE = 'https://pokeapi.co/api/v2/type';
const ALL_TYPES = [
  'normal', 'fire', 'water', 'electric', 'grass', 'ice', 'fighting', 'poison',
  'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy'
];

async function loadTypeMatchups(typeNames) {
  const container = document.getElementById('type-matchups');
  if (!container) return;

  try {
    const typeDataList = await Promise.all(
      typeNames.map((name) => fetch(`${TYPE_BASE}/${name}`).then((r) => r.json()))
    );

    // Arranca en 1x para los 18 tipos y va combinando (multiplicando) cada tipo del Pokémon
    const multipliers = Object.fromEntries(ALL_TYPES.map((t) => [t, 1]));

    typeDataList.forEach((typeData) => {
      const relations = typeData.damage_relations;
      relations.double_damage_from.forEach((t) => { multipliers[t.name] *= 2; });
      relations.half_damage_from.forEach((t) => { multipliers[t.name] *= 0.5; });
      relations.no_damage_from.forEach((t) => { multipliers[t.name] *= 0; });
    });

    renderTypeMatchups(container, multipliers);
  } catch (error) {
    container.innerHTML = '<div class="evo-status evo-status--error">No se pudieron calcular los matchups.</div>';
  }
}

function renderTypeMatchups(container, multipliers) {
  const groups = {
    x4: { label: 'Débil x4', types: [], cls: 'mu--weak' },
    x2: { label: 'Débil x2', types: [], cls: 'mu--weak' },
    x05: { label: 'Resiste x0.5', types: [], cls: 'mu--resist' },
    x025: { label: 'Resiste x0.25', types: [], cls: 'mu--resist' },
    x0: { label: 'Inmune', types: [], cls: 'mu--immune' }
  };

  Object.entries(multipliers).forEach(([type, mult]) => {
    if (mult === 4) groups.x4.types.push(type);
    else if (mult === 2) groups.x2.types.push(type);
    else if (mult === 0.5) groups.x05.types.push(type);
    else if (mult === 0.25) groups.x025.types.push(type);
    else if (mult === 0) groups.x0.types.push(type);
    // mult === 1 (neutro) no se muestra
  });

  const sections = Object.values(groups)
    .filter((g) => g.types.length > 0)
    .map((g) => `
      <div class="mu-group">
        <span class="mu-group__label ${g.cls}">${g.label}</span>
        <div class="mu-group__badges">
          ${g.types.map((t) => `<span class="badge badge--type-${t}">${t}</span>`).join('')}
        </div>
      </div>
    `)
    .join('');

  container.innerHTML = sections || '<div class="evo-status">Sin debilidades ni resistencias destacables.</div>';
}