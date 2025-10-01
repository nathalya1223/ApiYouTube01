const API_BASE = 'http://localhost:5200/api';

// Pega elementos do DOM
const statusEl = document.getElementById('status');
const channelsList = document.getElementById('channelsList');
const videosContainer = document.getElementById('videosContainer');
const videoChannelSelect = document.getElementById('videoChannel');
const channelForm = document.getElementById('channelForm');
const videoForm = document.getElementById('videoForm');
const refreshBtn = document.getElementById('refreshBtn');

// Fetch genérico
async function apiFetch(path, options = {}) {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      method: options.method || 'GET',
      headers: { 'Content-Type': 'application/json' },
      body: options.body ? JSON.stringify(options.body) : undefined
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`${res.status} - ${text || res.statusText}`);
    }

    if (res.status === 204) return null;

    const contentType = res.headers.get('Content-Type');
    if (contentType && contentType.includes('application/json')) {
      return await res.json();
    }
    return null;
  } catch (err) {
    console.error('API error', err);
    showStatus(`Erro: ${err.message}`, true);
    throw err;
  }
}

// Status
function showStatus(msg, isError = false) {
  if (!statusEl) return;
  statusEl.textContent = msg;
  statusEl.style.color = isError ? '#ff6b6b' : '#bfefff';
  setTimeout(() => {
    if (statusEl) statusEl.textContent = 'Pronto';
  }, 3000);
}

// Carrega canais
async function loadChannels() {
  if (!channelsList || !videoChannelSelect) return;
  channelsList.innerHTML = '<li>Carregando...</li>';
  try {
    const channels = await apiFetch('/channels');
    channelsList.innerHTML = '';
    videoChannelSelect.innerHTML = '<option value="">Selecione um canal (opcional)</option>';

    channels.forEach(c => {
      const li = document.createElement('li');
      li.innerHTML = `<div><strong>${c.name}</strong><div class="meta">${c.description || ''}</div></div>`;

      const btns = document.createElement('div');
      btns.style.display = 'flex';
      btns.style.gap = '8px';

      const selBtn = document.createElement('button');
      selBtn.textContent = 'Usar';
      selBtn.onclick = () => videoChannelSelect.value = c.id;
      btns.appendChild(selBtn);

      const delBtn = document.createElement('button');
      delBtn.textContent = 'Deletar';
      delBtn.onclick = async () => {
        if (!confirm(`Deletar canal "${c.name}"?`)) return;
        await apiFetch(`/channels/${c.id}`, { method: 'DELETE' });
        showStatus('Canal deletado');
        refreshAll();
      };
      btns.appendChild(delBtn);

      li.appendChild(btns);
      channelsList.appendChild(li);

      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = c.name;
      videoChannelSelect.appendChild(opt);
    });
  } catch (err) {
    channelsList.innerHTML = `<li>Erro: ${err.message}</li>`;
  }
}

// Carrega vídeos
async function loadVideos() {
  if (!videosContainer) return;
  videosContainer.innerHTML = '<div>Carregando...</div>';
  try {
    const items = await apiFetch('/videos');
    videosContainer.innerHTML = '';
    if (!items || items.length === 0) {
      videosContainer.innerHTML = '<div>Nenhum vídeo encontrado</div>';
      return;
    }

    items.forEach(v => {
      const div = document.createElement('div');
      div.className = 'card';

      const title = document.createElement('h4');
      title.textContent = v.title;

      const desc = document.createElement('p');
      desc.textContent = v.description || '';

      const meta = document.createElement('div');
      meta.className = 'meta';
      const chName = v.channel ? v.channel.name : 'Canal não definido';
      meta.innerHTML = `<span>${chName}</span><span>${new Date(v.publishedAt || Date.now()).toLocaleString()}</span>`;

      const actions = document.createElement('div');
      actions.className = 'actions';

      const delBtn = document.createElement('button');
      delBtn.textContent = 'Deletar';
      delBtn.onclick = async () => {
        if (!confirm(`Deletar vídeo "${v.title}"?`)) return;
        await apiFetch(`/videos/${v.id}`, { method: 'DELETE' });
        showStatus('Vídeo deletado');
        refreshAll();
      };

      actions.appendChild(delBtn);

      div.appendChild(title);
      div.appendChild(desc);
      div.appendChild(meta);
      div.appendChild(actions);

      videosContainer.appendChild(div);
    });
  } catch (err) {
    videosContainer.innerHTML = `<div>Erro: ${err.message}</div>`;
  }
}

// Criar canal
if (channelForm) {
  channelForm.addEventListener('submit', async ev => {
    ev.preventDefault();
    const nameEl = document.getElementById('channelName');
    const descEl = document.getElementById('channelDesc');
    if (!nameEl) return;

    const name = nameEl.value.trim();
    const desc = descEl ? descEl.value.trim() : '';

    if (!name) return alert('Nome é obrigatório');

    await apiFetch('/channels', { method: 'POST', body: { name, description: desc } });
    nameEl.value = '';
    if (descEl) descEl.value = '';
    showStatus('Canal criado');
    refreshAll();
  });
}

// Criar vídeo
if (videoForm) {
  videoForm.addEventListener('submit', async ev => {
    ev.preventDefault();
    const titleEl = document.getElementById('videoTitle');
    const urlEl = document.getElementById('videoUrl');
    const descEl = document.getElementById('videoDesc');
    const channelEl = document.getElementById('videoChannel');

    if (!titleEl || !urlEl) return;

    const title = titleEl.value.trim();
    const url = urlEl.value.trim();
    const desc = descEl ? descEl.value.trim() : '';
    const channelIdVal = channelEl ? channelEl.value : '';
    const channelId = channelIdVal ? parseInt(channelIdVal) : null;

    if (!title || !url) return alert('Preencha título e URL');

    const body = { title, url, description: desc };
    if (channelId) body.channelId = channelId;

    await apiFetch('/videos', { method: 'POST', body });

    titleEl.value = '';
    urlEl.value = '';
    if (descEl) descEl.value = '';
    if (channelEl) channelEl.value = '';

    showStatus('Vídeo criado');
    refreshAll();
  });
}

// Atualizar tudo
if (refreshBtn) {
  refreshBtn.addEventListener('click', refreshAll);
}

// Inicializa
window.addEventListener('DOMContentLoaded', () => {
  if (statusEl) statusEl.textContent = 'Carregando...';
  refreshAll().then(() => {
    if (statusEl) statusEl.textContent = 'Pronto';
  });
});
