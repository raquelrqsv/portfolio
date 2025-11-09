import * as Store from './store.js';
import { openMailtoReport, sendWithEmailJS } from './email.js';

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

const listBody = document.getElementById('listBody');
const search = document.getElementById('search');

let currentFilter = '';

function resetForm(){
  taskId.value = '';
  form.reset();
  status.value = 'todo';
  formTitle.textContent = 'Nova tarefa';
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
    const data = {
      title: title.value,
      description: description.value,
      dueDate: dueDate.value,
      status: status.value
    };
    if(taskId.value){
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
    return `
      <tr>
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

  // delegate actions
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
  title.focus();
}

function doDelete(id){
  if(confirm('Excluir esta tarefa?')){
    Store.remove(id);
    render();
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
      // substitui tudo pelo importado
      localStorage.setItem('crudlite.tasks', JSON.stringify(arr));
      render();
    }catch(err){
      alert('Falha ao importar: ' + err.message);
    }
  };
  reader.readAsText(file);
}

async function sendEmail(){
  const items = Store.all();
  if(!items.length){
    alert('Não há tarefas para enviar.');
    return;
  }

  // Padrão: abre cliente de e-mail
  openMailtoReport(items);

  // Opcional: EmailJS (descomente se configurou no index.html e em email.js)
  /*
  try{
    await sendWithEmailJS(items, '');
    alert('E-mail enviado com sucesso via EmailJS!');
  }catch(err){
    console.error(err);
    alert('Falha no envio via EmailJS (verifique configuração).');
  }
  */
}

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
  search.addEventListener('input', (e)=>{
    currentFilter = e.target.value || '';
    render();
  });

  render();
}

init();
