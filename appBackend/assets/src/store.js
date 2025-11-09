const KEY = 'crudlite.tasks';

function nowIso(){ return new Date().toISOString(); }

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
  }
}

export function all(){
  return load().sort((a,b)=> (b.updatedAt||b.createdAt||'').localeCompare(a.updatedAt||a.createdAt||''));
}

export function add(item){
  const list = load();
  const now = nowIso();
  const it = {
    id: item.id || `t_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
    title: (item.title||'').trim(),
    description: (item.description||'').trim(),
    dueDate: item.dueDate || '',
    status: item.status || 'todo',
    createdAt: now,
    updatedAt: now
  };
  list.push(it); save(list);
  return it;
}

export function update(id, patch){
  const list = load();
  const idx = list.findIndex(x=> x.id === id);
  if(idx === -1) return null;
  list[idx] = { ...list[idx], ...patch, updatedAt: nowIso() };
  save(list);
  return list[idx];
}

export function remove(id){
  const list = load().filter(x=> x.id !== id);
  save(list);
}

export function clear(){
  save([]);
}
