/* app.bundle.js
   - Tudo em 1 arquivo (sem imports) para funcionar em file:// e no GitHub Pages
   - Suporte a foto (dataURL) salvo no localStorage
   - Exportar/Importar JSON
   - Enviar por e-mail via mailto:
*/

(function(){
  // ======= Store (localStorage) =======
  const KEY = 'crudlite.tasks';
  const nowIso = () => new Date().toISOString();

  function load(){
    try{
      const raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : [];
    }catch(e){
      console.error('Falha ao ler localStorage', e);
      return [];
    }
  }
  function save(list){
    try{
      localStorage.setItem(KEY, JSON.stringify(list));
    }catch(e){
      console.error('Falha ao salvar localStorage', e);
      alert('Falha ao salvar. Pode ter estourado o limite do localStorage. Tente reduzir o tamanho das imagens.');
    }
  }
  const Store = {
    all(){
      return load().sort((a,b)=> (b.updatedAt||b.createdAt||'').localeCompare(a.updatedAt||a.createdAt||''));
    },
    add(item){
      const list = load();
      const now = nowIso();
      const it = {
        id: item.id || `t_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
        title: (item.title||'').trim(),
        description: (item.description||'').trim(),
        dueDate: item.dueDate || '',
        status: item.status || 'todo',
        photoDataUrl: item.photoDataUrl || '', // <- foto (dataURL)
        createdAt: now,
        updatedAt: now
      };
      list.push(it); save(list);
      return it;
    },
    update(id, patch){
      const list = load();
      const idx = list.findIndex(x=> x.id === id);
      if(idx === -1) return null;
      list[idx] = { ...list[idx], ...patch, updatedAt: nowIso() };
      save(list);
      return list[idx];
    },
    remove(id){
      const list = load().filter(x=> x.id !== id);
      save(list);
    },
    clear(){
      save([]);
    }
  };

  // ======= Email helpers =======
  function openMailtoReport(items){
    const subject = 'Relatório de Tarefas';
    const lines = [
      'Relatório de Tarefas',
      '====================',
      '',
      ...items.map((t,i)=>{
        const due = t.dueDate ? ` (prazo: ${t.dueDate})` : '';
        return `${i+1}. [${t.status.toUpperCase()}] ${t.title}${due}${t.description?'\n   '+t.description:''}`;
      })
    ];
    const body = encodeURIComponent(lines.join('\n'));
    const href = `mailto:?subject=${encodeURIComponent(subject)}&body=${body}`;
    window.location.href = href;
  }

  // ======= UI / App =======
  // Campos
  const form = document.getElementById('taskForm');
  const taskId = document.getElementById('taskId');
  const title = document.getElementById('title');
  const description = document.getElementById('description');
  const dueDate = document.getElementById('dueDate');
  const status = document.getElementById('status');
  const formTitle = document.getElementById('formTitle');

  const btnCancel = document.getElementById('btnCancel');
  const btnClearAll = document.getElementById('btnClearAll');
  const btnExport = document.getElementById('btnExport');
  const btnImport = document.getElementById('btnImport');
  const btnEmail  = document.getElementById('btnEmail');
  const fileImport = document.getElementById('fileImport');

  // Foto
  const photoInput = document.getElementById('photo');
  const photoPreviewWrap = document.getElementById('photoPreviewWrap');
  const photoPreview = document.getElementById('photoPreview');
  const btnRemovePhoto = document.getElementById('btnRemovePhoto');

  const listBody = document.getElementById('listBody');
  const search = document.getElementById('search');

  let currentFilter = '';
  let pendingPhotoDataUrl = '';          // dataURL da foto no formulário
  let pendingPhotoRemoved = false;       // sinaliza remoção

  function resetForm(){
    taskId.value = '';
    form.reset();
    status.value = 'todo';
    formTitle.textContent = 'Nova tarefa';
    clearPhotoPreview();
  }

  function clearPhotoPreview(){
    pendingPhotoDataUrl = '';
    pendingPhotoRemoved = false;
    if(photoPreviewWrap){
      photoPreviewWrap.hidden = true;
    }
    if(photoPreview){
      photoPreview.src = '';
    }
    if(photoInput){
      photoInput.value = '';
    }
  }

  function validate(){
    if(!title.value.trim()){
      title.focus();
      throw new Error('Título é obrigatório.');
    }
  }

  function onSubmit(e){
    e.preventDefault();
    try{
      validate();

      let photoDataUrlToSave = pendingPhotoDataUrl;
      const editing = Boolean(taskId.value);
      if(editing){
        const existing = Store.all().find(x=> x.id === taskId.value);
        if(existing){
          if(pendingPhotoRemoved){
            photoDataUrlToSave = '';
          }else if(!pendingPhotoDataUrl){
            photoDataUrlToSave = existing.photoDataUrl || '';
          }
        }
      }

      const data = {
        title: title.value,
        description: description.value,
        dueDate: dueDate.value,
        status: status.value,
        photoDataUrl: photoDataUrlToSave
      };

      if(editing){
        Store.update(taskId.value, data);
      }else{
        Store.add(data);
      }
      resetForm();
      render();
    }catch(err){
      alert(err.message || 'Erro ao salvar.');
    }
  }

  function render(){
    const items = Store.all().filter(it => {
      if(!currentFilter) return true;
      const q = currentFilter.toLowerCase();
      return it.title.toLowerCase().includes(q) || (it.description||'').toLowerCase().includes(q);
    });

    listBody.innerHTML = items.map(it => {
      const badgeClass = `badge ${it.status}`;
      const updated = new Date(it.updatedAt || it.createdAt).toLocaleString();
      const due = it.dueDate || '—';
      const photoCell = it.photoDataUrl
        ? `<img src="${it.photoDataUrl}" alt="foto" width="48" height="48" style="object-fit:cover;border-radius:8px;border:1px solid #243064" />`
        : '—';
      return `
        <tr>
          <td>${photoCell}</td>
          <td>
            <div><strong>${escapeHtml(it.title)}</strong></div>
            ${it.description? `<small style="color:#9fb0d9">${escapeHtml(it.description)}</small>`:''}
          </td>
          <td>${due}</td>
          <td><span class="${badgeClass}">${statusLabel(it.status)}</span></td>
          <td><small>${updated}</small></td>
          <td>
            <div class="row-actions">
              <button data-act="edit" data-id="${it.id}">Editar</button>
              <button data-act="del"  data-id="${it.id}" class="danger">Excluir</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    // Bind actions
    listBody.querySelectorAll('button[data-act]').forEach(btn=>{
      btn.addEventListener('click', (ev)=>{
        const id = ev.currentTarget.getAttribute('data-id');
        const act = ev.currentTarget.getAttribute('data-act');
        if(act === 'edit'){ startEdit(id); }
        else if(act === 'del'){ doDelete(id); }
      });
    });
  }

  function startEdit(id){
    const it = Store.all().find(x=> x.id === id);
    if(!it) return;
    taskId.value = it.id;
    title.value = it.title;
    description.value = it.description || '';
    dueDate.value = it.dueDate || '';
    status.value = it.status || 'todo';
    formTitle.textContent = 'Editar tarefa';

    if(it.photoDataUrl){
      pendingPhotoDataUrl = it.photoDataUrl;
      pendingPhotoRemoved = false;
      if(photoPreview){
        photoPreview.src = it.photoDataUrl;
      }
      if(photoPreviewWrap){
        photoPreviewWrap.hidden = false;
      }
    }else{
      clearPhotoPreview();
    }

    title.focus();
  }

  function doDelete(id){
    if(confirm('Excluir esta tarefa?')){
      Store.remove(id);
      render();
      // se estiver editando a mesma, reseta o form
      if(taskId.value === id) resetForm();
    }
  }

  function statusLabel(s){
    switch(s){
      case 'doing': return 'Em andamento';
      case 'done' : return 'Concluída';
      default     : return 'A fazer';
    }
  }

  function escapeHtml(str=''){
    return str.replace(/[&<>"']/g, m => ({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
    })[m]);
  }

  function exportJson(){
    const data = JSON.stringify(Store.all(), null, 2);
    const blob = new Blob([data], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'tarefas.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function importJsonFile(file){
    const reader = new FileReader();
    reader.onload = () => {
      try{
        const arr = JSON.parse(reader.result);
        if(!Array.isArray(arr)) throw new Error('JSON inválido.');
        localStorage.setItem(KEY, JSON.stringify(arr));
        render();
        resetForm();
      }catch(err){
        alert('Falha ao importar: ' + err.message);
      }
    };
    reader.readAsText(file);
  }

  function sendEmail(){
    const items = Store.all();
    if(!items.length){
      alert('Não há tarefas para enviar.');
      return;
    }
    openMailtoReport(items);
  }

  // ======= Foto: leitura e preview =======
  function handlePhotoFile(file){
    if(!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      pendingPhotoDataUrl = reader.result; // dataURL
      pendingPhotoRemoved = false;
      if(photoPreview){
        photoPreview.src = pendingPhotoDataUrl;
      }
      if(photoPreviewWrap){
        photoPreviewWrap.hidden = false;
      }
    };
    reader.readAsDataURL(file);
  }

  // ======= Bind inicial =======
  function init(){
    form.addEventListener('submit', onSubmit);
    btnCancel.addEventListener('click', resetForm);
    btnClearAll.addEventListener('click', ()=>{
      if(confirm('Apagar TODAS as tarefas?')){
        Store.clear();
        render();
        resetForm();
      }
    });
    btnExport.addEventListener('click', exportJson);
    btnImport.addEventListener('click', ()=> fileImport.click());
    fileImport.addEventListener('change', (e)=>{
      const file = e.target.files[0];
      if(file) importJsonFile(file);
      fileImport.value = '';
    });
    btnEmail.addEventListener('click', sendEmail);

    if(photoInput){
      photoInput.addEventListener('change', (e)=>{
        const file = e.target.files && e.target.files[0];
        if(file){
          if(file.size > 400*1024){
            if(!confirm('A imagem tem mais de ~400KB. Pode ocupar muito do localStorage. Continuar mesmo assim?')) {
              photoInput.value = '';
              return;
            }
          }
          handlePhotoFile(file);
        }
      });
    }
    if(btnRemovePhoto){
      btnRemovePhoto.addEventListener('click', ()=>{
        pendingPhotoDataUrl = '';
        pendingPhotoRemoved = true;
        clearPhotoPreview();
      });
    }

    if(search){
      search.addEventListener('input', (e)=>{
        currentFilter = e.target.value || '';
        render();
      });
    }

    render();
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  }else{
    init();
  }
})();
