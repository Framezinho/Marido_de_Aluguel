
'use strict';

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

// Ícones usados na interface
const paths = {
    snowflake: 'M12 2v20M3.34 7l17.32 10M3.34 17L20.66 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4M20 14l-4 1 1 4M4 14l4 1-1 4M20 10l-4-1 1-4',
    hammer: 'M14 4l6 6-3 3-3-3-9 11-3-3 11-9-3-3 3-3z',
    chair: 'M5 12V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6M4 12h16v6H4zM6 18v3M18 18v3',
    brick: 'M2 4h20v16H2zM2 9h20M2 15h20M8 4v5M16 4v5M12 9v6M8 15v5M16 15v5',
    anvil: 'M2 5h20l-4 6h-5v5l5 3v2H6v-2l4-3v-5H6z',
    key: 'M14 3a6 6 0 1 1-4 10L3 20v-4l5-5a6 6 0 0 1 6-8zM16 7h.01',
    camera: 'M3 6h13v10H3zM16 9l5-3v10l-5-3M8 16v4h7',
    washer: 'M4 2h16v20H4zM4 7h16M7 5h.01M10 5h.01M17 14a5 5 0 1 1-10 0 5 5 0 0 1 10 0z',
    tv: 'M2 4h20v14H2zM8 22h8M12 18v4',
    layers: 'M12 3l10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
    construction: 'M3 8h18v6H3zM5 14v7M19 14v7M7 8l5 6M14 8l5 6',
    window: 'M3 3h18v18H3zM12 3v18M3 12h18M6 9l3-3',
    waves: 'M2 6q3-4 6 0t6 0 6 0M2 12q3-4 6 0t6 0 6 0M2 18q3-4 6 0t6 0 6 0',
    pipe: 'M3 3h7v8a3 3 0 0 0 3 3h8v7h-8A10 10 0 0 1 3 11zM2 3h9M21 13v9',
    bug: 'M8 7l-3-4M16 7l3-4M12 8a5 5 0 0 1 5 5v3a5 5 0 0 1-10 0v-3a5 5 0 0 1 5-5zM12 8V5M7 12H3M17 12h4M7 17l-4 3M17 17l4 3M12 12v9',
    blinds: 'M3 3h18v18H3zM3 7h18M3 11h18M3 15h18M3 19h18M17 3v19',
    monitor: 'M2 3h20v14H2zM12 17v4M7 21h10',
    sofa: 'M5 12V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v5M5 10a3 3 0 0 0-3 3v5h20v-5a3 3 0 0 0-6 0v1H8v-1a3 3 0 0 0-3-3zM5 18v3M19 18v3',
    chevron: 'M6 9l6 6 6-6',
    roof: 'M2 12L12 3l10 9M5 10v11h14V10M9 21v-7h6v7',
    folder: 'M3 5h7l2 3h9v12H3z',

    house: 'M3 10l9-7 9 7v10h-6v-6H9v6H3z',
    menu: 'M4 6h16M4 12h16M4 18h16',
    x: 'M6 6l12 12M18 6L6 18',
    user: 'M20 21v-2a7 7 0 0 0-7-7h-2a7 7 0 0 0-7 7v2M12 9a4 4 0 1 0 0-8 4 4 0 0 0 0 8',
    search: 'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
    pin: 'M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6',
    bolt: 'M13 2L3 14h8l-1 8 11-13h-8z',
    drop: 'M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13z',
    paint: 'M3 4h13v6H3zM16 7h4v6h-8v8',
    spark: 'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z',
    tool: 'M14 6a6 6 0 0 0-8 8l-4 4 4 4 4-4a6 6 0 0 0 8-8l-4 4-4-4z',
    leaf: 'M20 3C8 3 3 9 5 16s15 6 15-13zM3 21L16 8',
    arrow: 'M4 12h16m-6-6 6 6-6 6',
    star: 'M12 2l3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1z',
    calendar: 'M3 5h18v16H3zM7 2v6M17 2v6M3 10h18',
    clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2',
    plus: 'M12 4v16M4 12h16',
    check: 'M4 12l5 5 11-11',
    users: 'M3 21v-3a6 6 0 0 1 12 0v3M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M17 4a4 4 0 0 1 0 8m1 2a5 5 0 0 1 3 5v2',
    list: 'M4 5h16M4 12h16M4 19h16',
    refresh: 'M20 10a8 8 0 1 0-2 8M20 3v7h-7',
    edit: 'M4 16l12-12 4 4L8 20H4z',
    info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 11v6M12 7v.1',
    shield: 'M12 2l9 4v6c0 5-5 9-9 10-4-1-9-5-9-10V6zM8 12l3 3 5-6'
};

const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[n] || paths.tool}"/></svg>`;
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = v => String(v ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const money = v => Number.isFinite(Number(v)) && v !== null && v !== '' ? Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : '—';
const same = (a, b) => String(a) === String(b);

const localDate = d => {
    const t = new Date(d);
    return new Date(t.getTime() - t.getTimezoneOffset() * 60000).toISOString().slice(0, 16)
};

const fmtDate = v => {
    if (!v) return '—';
    const d = new Date(String(v).replace(' ', 'T'));
    return isNaN(d) ? String(v) : d.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })
};

const getStore = (key, fallback) => {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback
    } catch {
        return fallback
    }
};

const store = (key, val) => {
    try {
        localStorage.setItem(key, JSON.stringify(val))
    } catch {
    }
};

// Dados fictícios para testar sem o banco de dados
const demoSeed = () => ({
    categorias: ['Elétrica', 'Hidráulica', 'Pintura', 'Limpeza', 'Montagem', 'Jardinagem'].map((nome, i) => ({ id: i + 1, nome })),
    prestadores: [
        { id: 1, nome: 'Carlos Almeida', cidade: 'Porto Alegre', preco_hora: 85, avaliacao: 4.9, disponivel: true, categoria_ids: [1, 5] },
        { id: 2, nome: 'Mariana Ribeiro', cidade: 'Porto Alegre', preco_hora: 70, avaliacao: 4.8, disponivel: true, categoria_ids: [4] },
        { id: 3, nome: 'Rafael Martins', cidade: 'Canoas', preco_hora: 95, avaliacao: 4.9, disponivel: false, categoria_ids: [2, 1] },
        { id: 4, nome: 'Juliana Costa', cidade: 'Porto Alegre', preco_hora: 65, avaliacao: 4.7, disponivel: true, categoria_ids: [3] },
        { id: 5, nome: 'André Santos', cidade: 'Gravataí', preco_hora: 80, avaliacao: 4.6, disponivel: true, categoria_ids: [5, 6] },
        { id: 6, nome: 'Patrícia Lima', cidade: 'Canoas', preco_hora: 75, avaliacao: 4.8, disponivel: false, categoria_ids: [4, 6] }
    ],
    clientes: [{ id: 1, nome: 'Cliente demonstração', telefone: '(51) 00000-0000', cidade: 'Porto Alegre' }],
    agendamentos: [{
        id: 1,
        cliente_id: 1,
        prestador_id: 1,
        endereco: 'Endereço fictício',
        data_hora: localDate(new Date(Date.now() - 86400000)),
        modalidade: 'agendado',
        valor: 85,
        status: 'concluido'
    }],
    avaliacoes: []
});

const state = {
    mode: getStore('mda_mode', 'api'),
    client: getStore('mda_client', null),
    data: { prestadores: [], clientes: [], categorias: [], agendamentos: [], avaliacoes: [] },
    errors: {},
    loading: true,
    filter: { q: '', cidade: '', cat: '', disp: '', sort: 'rating' },
    bookingFilter: 'todos',
    tab: 'prestadores',
    tableSearch: ''
};

const routes = ['prestadores', 'clientes', 'categorias', 'agendamentos', 'avaliacoes'];
let refreshToken = 0;

function arr(x) {
    return Array.isArray(x) ? x : Array.isArray(x?.data) ? x.data : Array.isArray(x?.dados) ? x.dados : Array.isArray(x?.rows) ? x.rows : []
}

function list(k) {
    return state.data[k] || []
}

function find(k, id) {
    return list(k).find(x => same(x.id, id))
}

function avail(p) {
    return p.disponivel === true || p.disponivel === 1 || p.disponivel === '1' || p.disponivel === 'true'
}

function cats(p) {
    let c = p.categorias ?? p.Categorias ?? p.Categoria ?? p.categoria_ids ?? p.categorias_ids ?? p.especialidades ?? [];
    if (!Array.isArray(c)) c = [c];
    return c.map(x => typeof x === 'object' ? x : find('categorias', x) || { id: x, nome: String(x) }).filter(Boolean)
}

function categoryIcon(name) {
    const s = norm(name).trim();

    const icons = {
        'eletrica': 'bolt',
        'hidraulica': 'drop',
        'jardinagem': 'leaf',
        'ar-condicionado': 'snowflake',
        'pintura': 'paint',
        'marcenaria': 'hammer',
        'montagem de moveis': 'chair',
        'limpeza residencial': 'spark',
        'limpeza': 'spark',
        'montagem': 'chair',
        'alvenaria': 'brick',
        'serralheria': 'anvil',
        'chaveiro': 'key',
        'instalacao de cameras': 'camera',
        'manutencao de eletrodomesticos': 'washer',
        'instalacao de tv': 'tv',
        'reparos gerais': 'tool',
        'instalacao de pisos': 'layers',
        'gesso e drywall': 'construction',
        'vidracaria': 'window',
        'limpeza de piscinas': 'waves',
        'manutencao de telhados': 'roof',
        'desentupimento': 'pipe',
        'dedetizacao': 'bug',
        'instalacao de cortinas e persianas': 'blinds',
        'informatica e redes': 'monitor',
        'limpeza de estofados': 'sofa'
    };

    return icons[s] || 'tool';
}

function initials(name) {
    return String(name || '?').trim().split(/\s+/).slice(0, 2).map(x => x[0]?.toUpperCase()).join('')
}

function bookingStatus(b) {
    const raw = norm(b.status ?? b.situacao ?? '').trim().replace(/\s+/g, '_');
    return ({pendente:'pendente', confirmado:'pendente', em_andamento:'pendente', agendado:'pendente', concluido:'concluido', concluida:'concluido', cancelado:'cancelado', cancelada:'cancelado'})[raw] || '';
}

function bookingActions(b) {
    const id = esc(b.id), status = bookingStatus(b);
    if (status === 'concluido') return `<button class="btn soft small" data-action="rate" data-id="${id}">Avaliar</button>`;
    if (status === 'cancelado') return '';
    return `${!status ? `<button class="btn primary small" data-action="pending" data-id="${id}">Confirmar / Pendente</button>` : ''}
        <button class="btn primary small" data-action="complete" data-id="${id}">Concluir</button>
        <button class="btn secondary small" data-action="cancelbooking" data-id="${id}">Cancelar</button>`;
}

function statusLabel(s) {
    return ({
        pendente: 'Pendente',
        concluido: 'Concluído',
        cancelado: 'Cancelado',
        confirmado: 'Confirmado',
        em_andamento: 'Em andamento'
    })[s] || s || '—'
}

function pill(txt, color = '') {
    return `<span class="pill ${color}">${esc(txt)}</span>`
}

function statusPill(s) {
    return pill(statusLabel(s), s === 'concluido' ? 'green' : s === 'pendente' ? 'orange' : 'blue')
}

function notify(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(notify.timer);
    notify.timer = setTimeout(() => t.classList.remove('show'), 4500)
}

// Mesma interface de chamadas para API real e demonstração
async function request(path, method = 'GET', body) {
    if (state.mode === 'demo') return demoRequest(path, method, body);

    let res;
    try {
        res = await fetch('/api/' + path, {
            method,
            headers: body ? { 'Content-Type': 'application/json' } : {},
            body: body ? JSON.stringify(body) : undefined,
            signal: AbortSignal.timeout(9000)
        })
    } catch {
        throw Error('Não foi possível conectar à API. Verifique o servidor Node.js.')
    }

    let data;
    try {
        data = await res.json()
    } catch {
        data = null
    }

    if (!res.ok) throw Error(data?.mensagem || data?.message || data?.erro || data?.error || `API retornou HTTP ${res.status}. Confira a rota ${path}.`);
    return data
}

function demoRequest(path, method, body) {
    const db = getStore('mda_demo', demoSeed());
    const [resource, id] = path.split('/');
    const rows = db[resource];

    if (!rows) throw Error('Rota não disponível');
    if (method === 'GET') return rows;

    if (method === 'POST') {
        const item = { ...body, id: Math.max(0, ...rows.map(x => Number(x.id))) + 1 };

        if (resource === 'prestadores') {
            item.avaliacao = null;
            item.categoria_ids = body.categorias || []
        }

        if (resource === 'agendamentos') {
            const p = db.prestadores.find(x => same(x.id, body.prestador_id));
            if (!p) throw Error('Prestador não encontrado');
            if (body.modalidade === 'imediato' && !avail(p)) throw Error('Prestador ocupado');

            item.valor = Number(p.preco_hora) * (body.modalidade === 'imediato' ? 1.2 : 1);
            item.status = 'pendente';
            if (body.modalidade === 'imediato') p.disponivel = false
        }

        if (resource === 'avaliacoes') {
            const b = db.agendamentos.find(x => same(x.id, body.agendamento_id));
            if (!b || bookingStatus(b) !== 'concluido') throw Error('Atendimento não concluído');
            if (rows.some(x => same(x.agendamento_id, b.id))) throw Error('Atendimento já avaliado');

            const p = db.prestadores.find(x => same(x.id, body.prestador_id));
            const scores = [...rows.filter(x => same(x.prestador_id, p.id)).map(x => Number(x.nota)), Number(body.nota)];
            p.avaliacao = scores.reduce((a, b) => a + b, 0) / scores.length
        }

        rows.push(item);
        store('mda_demo', db);
        return item
    }

    if (method === 'PUT' || method === 'PATCH') {
        const item = rows.find(x => same(x.id, id));
        if (!item) throw Error('Registro não encontrado');

        Object.assign(item, body);
        if (resource === 'prestadores' && body.categorias) item.categoria_ids = body.categorias;
        store('mda_demo', db);
        return item
    }

    throw Error('Operação não disponível')
}

async function refresh() {
    const token = ++refreshToken;
    state.loading = true;
    state.errors = {};
    state.data = Object.fromEntries(routes.map(k => [k, []]));

    updateConnection();
    render();

    const results = await Promise.allSettled(routes.map(k => request(k)));
    if (token !== refreshToken) return;

    routes.forEach((k, i) => {
        const r = results[i];
        if (r.status === 'fulfilled') state.data[k] = arr(r.value);
        else state.errors[k] = r.reason.message
    });

    state.loading = false;
    updateConnection();
    render()
}

function updateConnection() {
    const b = $('#connection');
    const errors = Object.keys(state.errors);

    b.className = 'connection ' + (state.loading ? '' : state.mode === 'demo' || errors.length === 0 ? 'online' : 'offline');

    $('#connectionText').textContent = state.loading
        ? 'Conectando'
        : state.mode === 'demo'
        ? 'Demonstração'
        : errors.length === routes.length
        ? 'API offline'
        : errors.length
        ? 'API parcial'
        : 'API conectada';

    const n = $('#notice');
    n.hidden = state.loading || (state.mode === 'api' && !errors.length);

    if (!n.hidden) {
        n.innerHTML = state.mode === 'demo'
            ? `<span><strong>Modo demonstração:</strong> dados fictícios, salvos apenas neste navegador.</span>
               <button class="btn secondary small" data-action="connect">Conectar à API</button>`
            : `<span><strong>${errors.length === routes.length ? 'API indisponível' : 'Conexão parcial'}.</strong>
               ${esc(errors.length === routes.length ? 'Inicie o back-end na porta 3000.' : 'Rotas com erro: ' + errors.join(', '))}</span>
               <button class="btn secondary small" data-action="refresh">Tentar novamente</button>
               <button class="btn soft small" data-action="demo">Ver demonstração</button>`;
    }
}

function mode(m) {
    state.mode = m;
    state.client = null;
    store('mda_mode', m);
    store('mda_client', null);
    refresh()
}

function options(rows, selected = '', placeholder = 'Selecione') {
    return `<option value="">${esc(placeholder)}</option>` +
        rows.map(x => `<option value="${esc(x.id)}" ${same(x.id, selected) ? 'selected' : ''}>${esc(x.nome)}</option>`).join('')
}

function field(label, name, type = 'text', value = '', extra = '') {
    return `<label class="field"><span>${esc(label)}</span><input name="${esc(name)}" type="${type}" value="${esc(value)}" ${extra}></label>`
}

function empty(title, desc = '', i = 'search') {
    return `<div class="empty">${icon(i)}<h3>${esc(title)}</h3><p>${esc(desc)}</p></div>`
}

function section(title, desc, link = '') {
    return `<div class="section-head"><div><h2>${title}</h2><p>${desc}</p></div>${link}</div>`
}

function page(title, desc, button = '') {
    return `<div class="page-head"><div><h1>${title}</h1><p>${desc}</p></div>${button}</div>`
}

function provider(p) {
    const rating = p.avaliacao == null
        ? 'Sem avaliações'
        : Number(p.avaliacao).toFixed(1).replace('.', ',');

    const specialties = cats(p).map(c => pill(c.nome)).join('') ||
        '<span class="muted">Especialidades não informadas</span>';

    return `
        <article class="provider">
            <div class="provider-top">
                <div class="avatar">${esc(initials(p.nome))}</div>
                <div>
                    <h3>${esc(p.nome)}</h3>
                    <p class="provider-sub">${icon('pin')}${esc(p.cidade || 'Cidade não informada')}</p>
                </div>
            </div>
            <div class="provider-tags">${specialties}</div>
            <div class="provider-mid">
                <div class="rating">${icon('star')}${esc(rating)}</div>
                ${pill(avail(p) ? '● Disponível agora' : 'Agendamento futuro', avail(p) ? 'green' : 'orange')}
            </div>
            <div class="provider-bottom">
                <div class="price">${money(p.preco_hora)} <small>/h</small></div>
                <button class="btn primary small" data-action="book" data-id="${esc(p.id)}">
                    Agendar ${icon('arrow')}
                </button>
            </div>
        </article>`;
}

function sorted(rows, sort = 'rating') {
    return [...rows].sort((a, b) =>
        sort === 'price'
            ? Number(a.preco_hora) - Number(b.preco_hora)
            : sort === 'name'
            ? String(a.nome).localeCompare(String(b.nome), 'pt-BR')
            : Number(b.avaliacao ?? 0) - Number(a.avaliacao ?? 0) ||
              Number(a.preco_hora) - Number(b.preco_hora)
    )
}

const art = `<svg viewBox="0 0 390 290" fill="none" aria-hidden="true"><circle cx="200" cy="148" r="120" fill="#d8edf3"/><circle cx="200" cy="148" r="94" fill="#e9f6f8"/><path d="M82 146L200 49l118 97" stroke="#77a8bd" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><path d="M104 136l96-78 96 78v108H104z" fill="#fff" stroke="#95bacb" stroke-width="2"/><path d="M87 145L200 50l113 95" stroke="#337c9f" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><rect x="172" y="158" width="56" height="86" rx="5" fill="#c9e5ee"/><rect x="122" y="150" width="36" height="42" rx="4" fill="#dfeff6" stroke="#a2c8d8" stroke-width="2"/><path d="M140 150v42m-18-21h36" stroke="#a2c8d8" stroke-width="2"/><rect x="242" y="150" width="36" height="42" rx="4" fill="#dfeff6" stroke="#a2c8d8" stroke-width="2"/><path d="M260 150v42m-18-21h36" stroke="#a2c8d8" stroke-width="2"/><circle cx="200" cy="113" r="15" fill="#d4eaf1"/><path d="M200 103v20m-10-10h20" stroke="#9ac3d3" stroke-width="2"/><path d="M51 244h298" stroke="#a9c9cf" stroke-width="2" stroke-linecap="round"/><g transform="translate(34 80)"><rect width="65" height="65" rx="19" fill="white" stroke="#d5e5eb"/><path d="M34 12L20 35h12l-3 18 17-25H34z" fill="#efbd63" stroke="#c69741" stroke-width="2"/></g><g transform="translate(280 98)"><rect width="68" height="68" rx="20" fill="white" stroke="#d5e5eb"/><path d="M34 15c-8 11-16 20-16 27a16 16 0 0 0 32 0c0-7-8-16-16-27z" fill="#c5e9f7" stroke="#5a9fbd" stroke-width="2"/></g><g transform="translate(263 206)"><rect width="100" height="44" rx="13" fill="#fff" stroke="#d6e8e3"/><circle cx="22" cy="22" r="12" fill="#dff3e9"/><path d="M16 22l4 4 8-9" stroke="#31865e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M42 17h43M42 26h32" stroke="#9abbb7" stroke-width="4" stroke-linecap="round"/></g><g transform="translate(36 198)"><rect width="55" height="55" rx="17" fill="#fff" stroke="#d5e5eb"/><path d="M17 14h22v9H17zm22 5h6v9H28v14" stroke="#648fa9" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></g></svg>`;

// Páginas e componentes da interface
const serviceGroups = [
    ['Instalações e manutenção', 'tool', ['eletrica','hidraulica','ar-condicionado','instalacao de tv','instalacao de cameras','manutencao de eletrodomesticos','informatica e redes']],
    ['Reformas e construção', 'hammer', ['pintura','alvenaria','instalacao de pisos','gesso e drywall','manutencao de telhados','serralheria','vidracaria']],
    ['Limpeza e conservação', 'spark', ['limpeza residencial','limpeza','limpeza de piscinas','limpeza de estofados','dedetizacao','jardinagem','desentupimento']],
    ['Móveis e outros serviços', 'chair', ['marcenaria','montagem de moveis','montagem','chaveiro','instalacao de cortinas e persianas','reparos gerais']]
];
function groupedCategories() {
    const categories = list('categorias');
    const groups = serviceGroups.map(([title, symbol, names]) => ({title, symbol, items: categories.filter(c => names.includes(norm(c.nome).trim()))}));
    const other = categories.filter(c => !serviceGroups.some(g => g[2].includes(norm(c.nome).trim())));
    if (other.length) groups.push({title:'Outros serviços', symbol:'folder', items:other});
    return groups.filter(g => g.items.length).map(g => `
        <details class="service-group" name="service-groups">
            <summary class="service-summary">
                <span class="category-icon">${icon(g.symbol)}</span>
                <span class="service-title"><strong>${esc(g.title)}</strong><small>${g.items.length} ${g.items.length === 1 ? 'serviço' : 'serviços'}</small></span>
                <span class="service-chevron">${icon('chevron')}</span>
            </summary>
            <div class="service-content category-grid">${g.items.map(c => `
                <button type="button" class="category" data-action="category" data-id="${esc(c.id)}">
                    <span class="category-icon">${icon(categoryIcon(c.nome))}</span>${esc(c.nome)}
                </button>`).join('')}</div>
        </details>`).join('') || empty('Nenhuma categoria carregada', 'Cadastre categorias na área Gerenciar.', 'list');
}

function home() {
    const categoryCards = groupedCategories();

    const featured = sorted(list('prestadores')).slice(0, 3).map(provider).join('') ||
        empty('Nenhum profissional encontrado', 'Cadastre profissionais ou conecte a API.', 'users');

    const steps = [
        ['Encontre um profissional', 'Busque pela especialidade e cidade.'],
        ['Escolha o melhor horário', 'Contrate agora ou agende para depois.'],
        ['Avalie o atendimento', 'Compartilhe sua experiência após o serviço.']
    ].map(([title, description], index) => `
        <div class="step">
            <span class="step-number">${index + 1}</span>
            <div>
                <strong>${title}</strong>
                <p>${description}</p>
            </div>
        </div>
    `).join('');

    return `
        <section class="hero">
            <div class="hero-copy">
                <span class="eyebrow">${icon('house')} Soluções para o dia a dia</span>
                <h1>Cuide da sua casa<br>com <em>quem entende.</em></h1>
                <p>Encontre profissionais, compare preços e agende serviços residenciais no momento ideal para você.</p>
                <form class="searchbar" id="heroSearch">
                    <label class="searchfield">
                        ${icon('search')}
                        <input name="q" aria-label="Serviço ou profissional" placeholder="De qual serviço precisa?">
                    </label>
                    <label class="searchfield">
                        ${icon('pin')}
                        <input name="cidade" aria-label="Cidade" placeholder="Sua cidade">
                    </label>
                    <button class="btn primary">Buscar ${icon('arrow')}</button>
                </form>
            </div>
            <div class="hero-art">${art}</div>
        </section>

        <section class="section">
            ${section('Qual serviço você precisa?', 'Abra um grupo para encontrar o serviço que precisa.',
                `<a class="link-btn" href="#profissionais" data-action="clearfilters">Ver todos ${icon('arrow')}</a>`)}
            <div class="service-groups">${categoryCards}</div>
        </section>

        <section class="section">
            ${section('Profissionais em destaque', 'Profissionais bem avaliados para te ajudar.',
                `<a class="link-btn" href="#profissionais" data-action="clearfilters">Ver profissionais ${icon('arrow')}</a>`)}
            <div class="provider-grid">${featured}</div>
        </section>

        <section class="section">
            ${section('Como funciona', 'É simples encontrar alguém para cuidar da sua casa.')}
            <div class="steps">${steps}</div>
        </section>`;
}

function professionalResults() {
    const f = state.filter;
    const rows = sorted(
        list('prestadores').filter(p =>
            (!f.q || norm([p.nome, ...cats(p).map(c => c.nome)].join(' ')).includes(norm(f.q))) &&
            (!f.cidade || norm(p.cidade).includes(norm(f.cidade))) &&
            (!f.cat || cats(p).some(c => same(c.id, f.cat))) &&
            (!f.disp || (f.disp === 'sim') === avail(p))
        ),
        f.sort
    );

    $('#resultsCount').textContent = `${rows.length} profissional(is) encontrado(s)`;
    $('#providerResults').innerHTML = rows.map(provider).join('') ||
        empty('Nenhum resultado', 'Experimente alterar os filtros.');
}

function professionals() {
    const f = state.filter;
    const header = page('Encontre profissionais', 'Compare especialidades, avaliações e valores por hora.',
        '<button class="btn secondary" data-action="clearfilters">Limpar filtros</button>');

    return header + `
        <div class="panel filters" id="filters">
            ${field('Buscar', 'q', 'text', f.q, 'placeholder="Nome ou serviço"')}
            ${field('Cidade', 'cidade', 'text', f.cidade, 'placeholder="Ex.: Porto Alegre"')}
            <label class="field">
                <span>Categoria</span>
                <select name="cat">${options(list('categorias'), f.cat, 'Todas')}</select>
            </label>
            <label class="field">
                <span>Disponibilidade</span>
                <select name="disp">
                    <option value="">Todas</option>
                    <option value="sim" ${f.disp === 'sim' ? 'selected' : ''}>Disponível agora</option>
                    <option value="nao" ${f.disp === 'nao' ? 'selected' : ''}>Ocupado</option>
                </select>
            </label>
            <label class="field">
                <span>Ordenar por</span>
                <select name="sort">
                    <option value="rating" ${f.sort === 'rating' ? 'selected' : ''}>Melhor avaliação</option>
                    <option value="price" ${f.sort === 'price' ? 'selected' : ''}>Menor preço</option>
                    <option value="name" ${f.sort === 'name' ? 'selected' : ''}>Nome</option>
                </select>
            </label>
        </div>
        <div class="section-head"><p id="resultsCount"></p></div>
        <div class="provider-grid" id="providerResults"></div>`;
}

function bookings() {
    const client = find('clientes', state.client);
    const rows = client
        ? list('agendamentos').filter(b => same(b.cliente_id, client.id))
        : [];

    const shown = rows
        .filter(b => state.bookingFilter === 'todos' || bookingStatus(b) === state.bookingFilter)
        .sort((a, b) => new Date(b.data_hora) - new Date(a.data_hora));

    const bookingCards = shown.map(b => {
        const p = find('prestadores', b.prestador_id);

        const action = bookingActions(b);

        return `
            <article class="panel booking-card">
                <div>
                    <h3>${esc(p?.nome || 'Prestador #' + b.prestador_id)}</h3>
                    <p>${esc(b.endereco)}</p>
                    ${statusPill(bookingStatus(b) || "Sem status")}
                </div>
                <div>
                    <p>Data e horário</p>
                    <strong>${esc(fmtDate(b.data_hora))}</strong>
                    <p>${b.modalidade === 'imediato' ? 'Imediato' : 'Agendado'}</p>
                </div>
                <div>
                    <p>Valor</p>
                    <div class="price">${money(b.valor)}</div>
                </div>
                <div class="actions">${action}</div>
            </article>`;
    }).join('') || empty(
        client ? 'Nenhum agendamento encontrado' : 'Nenhum cliente selecionado',
        client ? 'Busque profissionais e agende seu próximo serviço.' : 'Selecione ou cadastre um cliente para continuar.',
        'calendar'
    );

    const tabs = [
        ['todos', 'Todos'],
        ['pendente', 'Pendentes'],
        ['concluido', 'Concluídos'],
        ['cancelado', 'Cancelados']
    ].map(([v, t]) => `
        <button class="${state.bookingFilter === v ? 'active' : ''}" data-action="bookingfilter" data-value="${v}">${t}</button>
    `).join('');

    return page('Meus agendamentos', 'Acompanhe seus serviços e consulte o histórico.',
        `<a class="btn primary" href="#profissionais">${icon('plus')} Novo agendamento</a>`) + `
        <div class="panel notice-inline table-tools">
            <div>
                <strong>${client ? esc(client.nome) : 'Selecione seu cadastro de cliente'}</strong>
                <p class="muted">Seleção de perfil para demonstração acadêmica, sem autenticação.</p>
            </div>
            <button class="btn secondary small" data-action="profile">
                ${client ? 'Trocar cliente' : 'Selecionar cliente'}
            </button>
        </div>
        <div class="tabs">${tabs}</div>
        <div class="stack">${bookingCards}</div>`;
}

const tabLabels = {
    prestadores: 'Prestadores',
    clientes: 'Clientes',
    categorias: 'Categorias',
    agendamentos: 'Agendamentos',
    avaliacoes: 'Avaliações'
};

function management() {
    const stats = [
        ['prestadores', 'Profissionais', 'users'],
        ['clientes', 'Clientes', 'user'],
        ['agendamentos', 'Agendamentos', 'calendar'],
        ['avaliacoes', 'Avaliações', 'star']
    ].map(([k, t, i]) => `
        <div class="stat">
            <span class="category-icon">${icon(i)}</span>
            <div>
                <strong>${state.errors[k] ? '—' : list(k).length}</strong>
                <span>${t}</span>
            </div>
        </div>
    `).join('');

    const tabs = Object.entries(tabLabels).map(([k, t]) => `
        <button class="${k === state.tab ? 'active' : ''}" data-action="tab" data-value="${k}">${t}</button>
    `).join('');

    const addButton = ['prestadores', 'clientes', 'categorias'].includes(state.tab)
        ? `<button class="btn primary small" data-action="new" data-value="${state.tab}">${icon('plus')} Novo cadastro</button>`
        : '';

    return page('Painel de gerenciamento', 'Visão geral dos registros da plataforma.',
        `<button class="btn secondary" data-action="refresh">${icon('refresh')} Atualizar</button>`) + `
        <div class="callout notice-inline">
            Ambiente acadêmico de gerenciamento. Não representa um painel com controle de acesso por senha.
        </div>
        <div class="stats">${stats}</div>
        <section class="panel">
            <div class="tabs">${tabs}</div>
            <div class="table-tools">
                <input id="tableSearch" aria-label="Pesquisar registros" placeholder="Pesquisar registros..." value="${esc(state.tableSearch)}">
                ${addButton}
            </div>
            <div id="tableResults"></div>
        </section>`;
}

function tableRender() {
    let k = state.tab;
    let rows = list(k).filter(r =>
        !state.tableSearch || norm(JSON.stringify(r)).includes(norm(state.tableSearch))
    );

    const names = {
        prestadores: ['Nome', 'Cidade', 'Preço / h', 'Disponibilidade', 'Ações'],
        clientes: ['Nome', 'Telefone', 'Cidade', 'Ações'],
        categorias: ['ID', 'Nome', 'Ações'],
        agendamentos: ['Cliente', 'Prestador', 'Data', 'Valor', 'Status', 'Ações'],
        avaliacoes: ['Cliente', 'Prestador', 'Nota', 'Comentário']
    };

    const cell = v => `<td>${esc(v ?? '—')}</td>`;

    const html = rows.map(r => {
        const id = esc(r.id);
        const edit = `<button class="btn secondary small" data-action="edit" data-value="${k}" data-id="${id}">${icon('edit')} Editar</button>`;
        let c = '';

        if (k === 'prestadores') {
            c = cell(r.nome) + cell(r.cidade) + cell(money(r.preco_hora)) +
                `<td>${pill(avail(r) ? 'Disponível' : 'Ocupado', avail(r) ? 'green' : 'orange')}</td>
                <td><div class="actions">${edit}
                <button class="btn soft small" data-action="availability" data-id="${id}">
                    ${avail(r) ? 'Marcar ocupado' : 'Disponibilizar'}
                </button></div></td>`;
        }

        if (k === 'clientes') {
            c = cell(r.nome) + cell(r.telefone) + cell(r.cidade) + `<td>${edit}</td>`;
        }

        if (k === 'categorias') {
            c = cell(r.id) + cell(r.nome) + `<td>${edit}</td>`;
        }

        if (k === 'agendamentos') {
            c = cell(find('clientes', r.cliente_id)?.nome || r.cliente_id) +
                cell(find('prestadores', r.prestador_id)?.nome || r.prestador_id) +
                cell(fmtDate(r.data_hora)) + cell(money(r.valor)) +
                `<td>${statusPill(bookingStatus(r) || "Sem status")}</td>
                <td><div class="actions">${bookingActions(r)}</div></td>`;
        }

        if (k === 'avaliacoes') {
            c = cell(find('clientes', r.cliente_id)?.nome || r.cliente_id) +
                cell(find('prestadores', r.prestador_id)?.nome || r.prestador_id) +
                cell(r.nota) + cell(r.comentario);
        }

        return `<tr>${c}</tr>`;
    }).join('');

    $('#tableResults').innerHTML = rows.length
        ? `<div class="table-wrap"><table>
            <thead><tr>${names[k].map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead>
            <tbody>${html}</tbody>
           </table></div>`
        : empty('Nenhum registro encontrado', state.errors[k] || 'Os registros aparecerão aqui.', 'list');
}

function render() {
    let current = location.hash.slice(1) || 'inicio';
    if (!['inicio', 'profissionais', 'agendamentos', 'gestao'].includes(current)) {
        current = 'inicio';
    }

    $$('[data-nav]').forEach(a => {
        a.classList.toggle('active', a.dataset.nav === current);
        if (a.dataset.nav === current) {
            a.setAttribute('aria-current', 'page');
        } else {
            a.removeAttribute('aria-current');
        }
    });

    const pages = {
        inicio: home,
        profissionais: professionals,
        agendamentos: bookings,
        gestao: management
    };

    $('#view').innerHTML = state.loading
        ? '<div class="loading">Carregando dados…</div>'
        : pages[current]();

    if (!state.loading && current === 'profissionais') professionalResults();
    if (!state.loading && current === 'gestao') tableRender();

    $('#profileButton').title = find('clientes', state.client)?.nome || 'Selecionar cliente';
}

const dialog = $('#dialog');

function open(title, content) {
    $('#dialogTitle').textContent = title;
    $('#dialogContent').innerHTML = content;
    if (!dialog.open) dialog.showModal()
}

function close() {
    if (dialog.open) dialog.close()
}

function form(content, action, label = 'Salvar') {
    return `<form class="form" data-form="${action}">
        ${content}
        <div class="form-error" hidden></div>
        <div class="form-actions">
            <button type="button" class="btn secondary" data-action="close">Voltar</button>
            <button class="btn primary" type="submit">${label}</button>
        </div>
    </form>`
}

function profile() {
    open('Meu perfil', form(`
        <p class="muted">Selecione um cliente cadastrado. Não é login; esta versão usa seleção de perfil para testes locais.</p>
        <label class="field">
            <span>Cliente</span>
            <select name="cliente_id" required>
                ${options(list('clientes'), state.client, 'Selecione um cliente')}
            </select>
        </label>
        <button type="button" class="btn soft" data-action="newclient">
            ${icon('plus')} Cadastrar novo cliente
        </button>`, 'profile', 'Selecionar'));
}

function book(id) {
    const p = find('prestadores', id);
    if (!p) return;

    open('Solicitar atendimento', form(`
        <div class="booking-head">
            <div class="avatar">${esc(initials(p.nome))}</div>
            <div>
                <h3>${esc(p.nome)}</h3>
                <p class="muted">${money(p.preco_hora)} por hora • ${esc(p.cidade)}</p>
            </div>
        </div>
        <input type="hidden" name="prestador_id" value="${esc(id)}">
        <label class="field">
            <span>Cliente</span>
            <select name="cliente_id" required>${options(list('clientes'), state.client, 'Selecione o cliente')}</select>
        </label>
        ${!list('clientes').length
            ? '<button type="button" class="btn soft" data-action="newclient">Cadastrar cliente primeiro</button>'
            : ''}
        <label class="field">
            <span>Modalidade</span>
            <select name="modalidade">
                <option value="agendado">Agendar para depois</option>
                <option value="imediato" ${avail(p) ? '' : 'disabled'}>Atendimento imediato (+20%)</option>
            </select>
        </label>
        <label class="field" id="dateField">
            <span>Data e horário</span>
            <input type="datetime-local" name="data_hora" required
                min="${localDate(new Date())}"
                value="${localDate(new Date(Date.now() + 3600000))}">
        </label>
        ${field('Endereço do atendimento', 'endereco', 'text', '',
            'required maxlength="255" placeholder="Rua, número, bairro e cidade"')}
        <div class="estimate">
            <div>
                <strong id="estimateValue">${money(p.preco_hora)}</strong>
                <p class="muted">Estimativa de 1 hora</p>
            </div>
            ${icon('clock')}
        </div>
        <p class="muted">
            O valor definitivo é calculado pela API. O serviço solicitado é representado
            pelo profissional selecionado; categoria no agendamento depende do back-end.
        </p>`, 'book', 'Confirmar agendamento'));

    const f = $('[data-form="book"]');
    f.elements.modalidade.addEventListener('change', () => {
        const now = f.elements.modalidade.value === 'imediato';
        $('#dateField').hidden = now;
        f.elements.data_hora.required = !now;
        f.elements.data_hora.disabled = now;
        $('#estimateValue').textContent = money(Number(p.preco_hora) * (now ? 1.2 : 1));
    });
}

function record(k, id = null, profileNew = false) {
    const r = id ? find(k, id) : {};
    if (id && !r) return;

    let c = `
        <input type="hidden" name="id" value="${esc(id || '')}">
        <input type="hidden" name="resource" value="${k}">
        <input type="hidden" name="profileNew" value="${profileNew ? '1' : '0'}">
        ${field('Nome', 'nome', 'text', r.nome || '', 'required maxlength="100"')}`;

    if (k !== 'categorias') {
        c += field('Cidade', 'cidade', 'text', r.cidade || '', 'required maxlength="100"');
    }

    if (k === 'clientes') {
        c += field('Telefone', 'telefone', 'tel', r.telefone || '', 'required maxlength="20"');
    }

    if (k === 'prestadores') {
        c += field('Preço por hora (R$)', 'preco_hora', 'number', r.preco_hora ?? '',
            'required min="0.01" step="0.01"');

        c += `
            <label class="field">
                <span>Disponibilidade</span>
                <select name="disponivel">
                    <option value="true" ${!id || avail(r) ? 'selected' : ''}>Disponível agora</option>
                    <option value="false" ${id && !avail(r) ? 'selected' : ''}>Ocupado</option>
                </select>
            </label>
            <div class="field">
                <span>Especialidades</span>
                <div class="checks">
                    ${list('categorias').map(x => `
                        <label class="check">
                            <input name="categorias" type="checkbox" value="${esc(x.id)}"
                                ${cats(r).some(a => same(a.id, x.id)) ? 'checked' : ''}>
                            ${esc(x.nome)}
                        </label>
                    `).join('') || '<p class="muted">Cadastre categorias antes de associá-las.</p>'}
                </div>
                <p class="muted">O envio de especialidades usa o campo categorias (lista de IDs); depende do suporte da API.</p>
            </div>`;
    }

    open(id ? 'Editar cadastro' : 'Novo cadastro', form(c, 'record'));
}

function rate(id) {
    const b = find('agendamentos', id);
    if (!b || bookingStatus(b) !== 'concluido' || !same(b.cliente_id, state.client)) return;

    open('Avaliar atendimento', form(`
        <input type="hidden" name="id" value="${esc(id)}">
        <p>Avalie o atendimento de ${esc(find('prestadores', b.prestador_id)?.nome || 'seu prestador')}.</p>
        <label class="field">
            <span>Nota</span>
            <select name="nota" required>
                <option value="5">5 — Excelente</option>
                <option value="4">4 — Muito bom</option>
                <option value="3">3 — Bom</option>
                <option value="2">2 — Regular</option>
                <option value="1">1 — Ruim</option>
            </select>
        </label>
        <label class="field">
            <span>Comentário</span>
            <textarea name="comentario" maxlength="1000" placeholder="Como foi o atendimento?"></textarea>
        </label>`, 'rate', 'Enviar avaliação'));
}

function confirmAction(title, desc, resource, id, body) {
    open(title, form(`
        <p>${esc(desc)}</p>
        <input type="hidden" name="resource" value="${esc(resource)}">
        <input type="hidden" name="id" value="${esc(id)}">
        <input type="hidden" name="payload" value="${esc(JSON.stringify(body))}">`,
        'change', 'Confirmar'));
}

function connection() {
    open('Conexão com o sistema', `
        <div class="form">
            <p class="muted">
                API local via servidor do front-end:
                <strong>http://localhost:3000</strong> (padrão).
                O servidor intermediário evita problemas de CORS.
            </p>
            <button class="btn primary" data-action="connect">Usar API real</button>
            <button class="btn secondary" data-action="demo">Usar demonstração local</button>
            <p class="muted">Dados de demonstração não são enviados ao MySQL.</p>
        </div>`);
}

function goto(p) {
    if (location.hash === '#' + p) render();
    else location.hash = p;
}

function clearFilters() {
    state.filter = { q: '', cidade: '', cat: '', disp: '', sort: 'rating' };
}

// Interações da página
document.addEventListener('click', e => {
    const el = e.target.closest('[data-action]');
    if (!el) return;

    const { action: a, id, value: v } = el.dataset;

    if (a === 'clearfilters') {
        clearFilters();
        if (el.tagName !== 'A') render();
        else if (location.hash === '#profissionais') render();
        return;
    }

    e.preventDefault();

    if (a === 'refresh') refresh();

    if (a === 'connect' || a === 'demo') {
        close();
        mode(a === 'demo' ? 'demo' : 'api');
    }

    if (a === 'category') {
        clearFilters();
        state.filter.cat = id;
        goto('profissionais');
    }

    if (a === 'book') book(id);
    if (a === 'profile') profile();
    if (a === 'newclient') record('clientes', null, true);
    if (a === 'new') record(v);
    if (a === 'edit') record(v, id);
    if (a === 'close') close();
    if (a === 'rate') rate(id);

    if (a === 'tab') {
        state.tab = v;
        state.tableSearch = '';
        render();
    }

    if (a === 'bookingfilter') {
        state.bookingFilter = v;
        render();
    }

    if (a === 'availability') {
        const p = find('prestadores', id);
        if (p) {
            confirmAction('Alterar disponibilidade', `Alterar a disponibilidade de ${p.nome}?`,
                'prestadores', id, { disponivel: !avail(p) });
        }
    }

    if (a === 'pending') {
        confirmAction('Confirmar atendimento', 'Marcar este agendamento como pendente?',
            'agendamentos', id, { status: 'pendente' });
    }

    if (a === 'complete') {
        confirmAction('Concluir atendimento', 'Marcar este agendamento como concluído?',
            'agendamentos', id, { status: 'concluido' });
    }

    if (a === 'cancelbooking') {
        confirmAction('Cancelar atendimento', 'Solicitar o cancelamento deste agendamento?',
            'agendamentos', id, { status: 'cancelado' });
    }
});

document.addEventListener('input', e => {
    if (e.target.closest('#filters')) {
        state.filter[e.target.name] = e.target.value;
        professionalResults();
    }

    if (e.target.id === 'tableSearch') {
        state.tableSearch = e.target.value;
        tableRender();
    }
});

document.addEventListener('change', e => {
    if (e.target.closest('#filters')) {
        state.filter[e.target.name] = e.target.value;
        professionalResults();
    }
});

document.addEventListener('submit', async e => {
    const f = e.target;

    if (f.id === 'heroSearch') {
        e.preventDefault();
        clearFilters();

        const d = new FormData(f);
        state.filter.q = d.get('q');
        state.filter.cidade = d.get('cidade');
        goto('profissionais');
        return;
    }

    if (!f.dataset.form) return;
    e.preventDefault();

    const d = new FormData(f);
    const a = f.dataset.form;
    const submit = f.querySelector('[type=submit]');
    const err = f.querySelector('.form-error');

    submit.disabled = true;
    err.hidden = true;

    try {
        if (a === 'profile') {
            state.client = Number(d.get('cliente_id'));
            store('mda_client', state.client);
            close();
            render();
            notify('Cliente selecionado.');
            return;
        }

        if (a === 'book') {
            const immediate = d.get('modalidade') === 'imediato';
            const date = immediate ? localDate(new Date()) : d.get('data_hora');

            if (!immediate && new Date(date) <= new Date()) {
                throw Error('Selecione um horário futuro.');
            }

            await request('agendamentos', 'POST', {
                cliente_id: Number(d.get('cliente_id')),
                prestador_id: Number(d.get('prestador_id')),
                endereco: d.get('endereco').trim(),
                data_hora: date.replace('T', ' ') + ':00',
                modalidade: d.get('modalidade'),
                status: 'pendente'
            });

            state.client = Number(d.get('cliente_id'));
            store('mda_client', state.client);
        }

        if (a === 'record') {
            const k = d.get('resource');
            const id = d.get('id');
            let body = { nome: d.get('nome').trim() };

            if (k !== 'categorias') body.cidade = d.get('cidade').trim();
            if (k === 'clientes') body.telefone = d.get('telefone').trim();

            if (k === 'prestadores') {
                body.preco_hora = Number(d.get('preco_hora'));
                body.disponivel = d.get('disponivel') === 'true';
                body.categorias = d.getAll('categorias').map(Number);
            }

            const result = await request(k + (id ? '/' + id : ''),
                id ? 'PUT' : 'POST', body);

            if (d.get('profileNew') === '1') {
                const newId = result?.id ?? result?.data?.id ?? result?.cliente?.id;
                if (newId) {
                    state.client = newId;
                    store('mda_client', newId);
                }
            }
        }

        if (a === 'rate') {
            const b = find('agendamentos', d.get('id'));

            await request('avaliacoes', 'POST', {
                agendamento_id: Number(b.id),
                cliente_id: Number(b.cliente_id),
                prestador_id: Number(b.prestador_id),
                nota: Number(d.get('nota')),
                comentario: d.get('comentario').trim()
            });
        }

        if (a === 'change') {
            await request(
                d.get('resource') + '/' + d.get('id'),
                'PUT',
                JSON.parse(d.get('payload'))
            );
        }

        close();
        notify(a === 'book' ? 'Agendamento solicitado!' : 'Operação realizada com sucesso.');

        if (a === 'book') goto('agendamentos');
        await refresh();

    } catch (ex) {
        err.textContent = ex.message;
        err.hidden = false;
    } finally {
        submit.disabled = false;
    }
});

$('#closeDialog').onclick = close;
$('#profileButton').onclick = profile;
$('#connection').onclick = connection;

$('#menuToggle').onclick = () => {
    const open = $('#nav').classList.toggle('open');
    $('#menuToggle').setAttribute('aria-expanded', String(open));
};

window.addEventListener('hashchange', () => {
    $('#nav').classList.remove('open');
    $('#menuToggle').setAttribute('aria-expanded', 'false');
    render();
    window.scrollTo(0, 0);
});

$$('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
refresh();
