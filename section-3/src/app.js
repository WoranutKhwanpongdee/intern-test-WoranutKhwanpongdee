// Simple Task Tracker (Mock) - app.js
// Uses mock data and simulated API delays via setTimeout + Promise

const API_DELAY = 500; // ms
const LOGIN_DELAY = 800; // ms for simulated login

// Load mock data from db.json if available, otherwise fallback to inline defaults
let MOCK = {
  users: [
    { id: 1, username: 'admin1', password: 'adminpass', role: 'admin' },
    { id: 2, username: 'emp1', password: 'emppass', role: 'employee' }
  ],
  tasks: [
    { id: 101, title: 'Setup UI', status: 'To Do', assignedTo: 2 },
    { id: 102, title: 'Design DB', status: 'Done', assignedTo: 2 }
  ]
};

try {
  // try fetching local db.json (works when served via HTTP)
  fetch('db.json').then(r => r.json()).then(json => { MOCK = json; render(); }).catch(()=>render());
} catch(e){ render(); }

// Simulated API
function apiGetUsers(){
  return new Promise(resolve => setTimeout(()=>resolve(MOCK.users.slice()), API_DELAY));
}
function apiGetTasks(){
  return new Promise(resolve => setTimeout(()=>resolve(MOCK.tasks.slice()), API_DELAY));
}
function apiCreateTask(task){
  return new Promise(resolve => setTimeout(()=>{
    const id = (MOCK.tasks.reduce((m,t)=>Math.max(m,t.id),0) || 0) + 1;
    const newTask = { id, ...task };
    MOCK.tasks.push(newTask);
    saveToLocalStorage();
    resolve(newTask);
  }, API_DELAY));
}
function apiUpdateTask(id, patch){
  return new Promise(resolve => setTimeout(()=>{
    const t = MOCK.tasks.find(x=>x.id===id);
    if(t){ Object.assign(t, patch); saveToLocalStorage(); }
    resolve(t);
  }, API_DELAY));
}

// Simulated login API with separate delay
function login(username, password){
  return new Promise((resolve, reject) => {
    setTimeout(()=>{
      const user = MOCK.users.find(u => u.username === username);
      if(!user) return reject(new Error('User not found'));
      if(user.password !== password) return reject(new Error('Incorrect password'));
      resolve(user);
    }, LOGIN_DELAY);
  });
}

// Persist mock data to localStorage so changes survive reloads in this demo
function saveToLocalStorage(){
  try{ localStorage.setItem('mock_data', JSON.stringify(MOCK)); }catch(e){}
}
function loadFromLocalStorage(){
  try{ const s = localStorage.getItem('mock_data'); if(s) MOCK = JSON.parse(s); }catch(e){}
}
loadFromLocalStorage();

// Simple auth state
let currentUser = null;
function setCurrentUser(user){
  currentUser = user; localStorage.setItem('current_user', JSON.stringify(user)); renderHeader(); navigateToRoleHome();
}
function loadCurrentUser(){
  try{ const s = localStorage.getItem('current_user'); if(s) currentUser = JSON.parse(s); }catch(e){}
}
loadCurrentUser();

// Routing (hash-based)
function navigate(hash){ location.hash = hash; }
function navigateToRoleHome(){
  if(!currentUser) { navigate('#/login'); return; }
  const role = (currentUser.role || '').toString().toLowerCase();
  if(role === 'admin') navigate('#/admin'); else navigate('#/employee');
}

// Render header with logout
function renderHeader(){
  const el = document.getElementById('user-bar');
  if(currentUser){
    const displayName = currentUser.name || currentUser.username || ('user'+currentUser.id);
    el.innerHTML = `Logged in as <strong>${displayName}</strong> (${currentUser.role}) <button id="logout-btn" class="secondary">Logout</button>`;
    document.getElementById('logout-btn').addEventListener('click', ()=>{ localStorage.removeItem('current_user'); currentUser=null; render(); navigate('#/login'); });
  } else {
    el.innerHTML = '';
  }
}

// Route guard
function requireRole(role){
  if(!currentUser){ alert('Please login first'); navigate('#/login'); return false; }
  const r1 = (currentUser.role || '').toString().toLowerCase();
  const r2 = (role || '').toString().toLowerCase();
  if(r1 !== r2){ alert('Access denied for your role'); navigateToRoleHome(); return false; }
  return true;
}

// Main render function
async function render(){
  loadFromLocalStorage(); loadCurrentUser(); renderHeader();
  const app = document.getElementById('app');
  const hash = location.hash || '#/login';
  document.body.classList.remove('login-page');

  if(hash === '#/login'){
    document.body.classList.add('login-page');
    renderLogin(app);
    return;
  }
  if(hash === '#/admin'){
    if(!requireRole('admin')) return;
    await renderAdmin(app);
    return;
  }
  if(hash === '#/employee'){
    if(!requireRole('employee')) return;
    await renderEmployee(app);
    return;
  }
  // default
  navigate('#/login');
}

// Login page
async function renderLogin(container){
  const tpl = document.getElementById('login-template');
  container.innerHTML = '';
  container.appendChild(tpl.content.cloneNode(true));
  const input = document.getElementById('user-input');
  const pass = document.getElementById('pass-input');
  // ...ไม่แสดง login-hint อีกต่อไป...
  document.getElementById('login-btn').addEventListener('click', ()=>{
    const username = input.value.trim();
    const password = pass.value;
    if(!username || !password){ alert('Enter username and password'); return; }
    // call simulated login API with LOGIN_DELAY
    login(username, password).then(u=>{ setCurrentUser(u); }).catch(err=>{ alert(err.message); });
  });
}

// Admin page
async function renderAdmin(container){
  const tpl = document.getElementById('admin-template');
  container.innerHTML = '';
  container.appendChild(tpl.content.cloneNode(true));
  document.getElementById('new-task-btn').addEventListener('click', ()=> showCreateTask(container));
  const listWrap = document.getElementById('admin-list');
  listWrap.innerHTML = '<small>Loading tasks...</small>';
  const tasks = await apiGetTasks();
  const users = await apiGetUsers();
  if(tasks.length===0) listWrap.innerHTML = '<p>No tasks yet</p>';
  else listWrap.innerHTML = '';
  tasks.forEach(t=>{
    const el = renderTaskForAdmin(t, users);
    listWrap.appendChild(el);
  });
}

function renderTaskForAdmin(task, users){
  const div = document.createElement('div'); div.className='task';
  const assignee = users.find(u=>u.id === task.assignedTo);
  const assigneeLabel = assignee ? assignee.username : task.assignedTo;
  const meta = document.createElement('div'); meta.innerHTML = `<strong>${task.title}</strong><div class="meta">Assignee: ${assigneeLabel} · <span class="status-badge ${task.status==='Done'? 'done':''}">${task.status}</span></div>`;
  const actions = document.createElement('div');
  const del = document.createElement('button'); del.textContent='Delete'; del.className='secondary';
  del.addEventListener('click', async ()=>{
    if(!confirm('Delete this task?')) return;
    MOCK.tasks = MOCK.tasks.filter(x=>x.id!==task.id); saveToLocalStorage(); render();
  });
  const edit = document.createElement('button'); edit.textContent='Toggle Status'; edit.style.marginLeft='8px';
  edit.addEventListener('click', async ()=>{ const newStatus = task.status==='Done'? 'To Do':'Done'; await apiUpdateTask(task.id,{status:newStatus}); render(); });
  actions.appendChild(edit); actions.appendChild(del);
  div.appendChild(meta); div.appendChild(actions);
  return div;
}

// Show create task form
async function showCreateTask(container){
  const tpl = document.getElementById('create-task-template');
  const node = tpl.content.cloneNode(true);
  container.prepend(node);
  const users = await apiGetUsers();
  const sel = document.getElementById('task-assignee');
  sel.innerHTML = '';
  users.forEach(u=>{ const o = document.createElement('option'); o.value = u.id; o.textContent = `${u.username} (${u.role})`; sel.appendChild(o); });
  document.getElementById('create-btn').addEventListener('click', async ()=>{
    const title = document.getElementById('task-title').value.trim();
    const assigneeId = parseInt(document.getElementById('task-assignee').value,10);
    if(!title || !assigneeId){ alert('Provide title and assignee'); return; }
    await apiCreateTask({ title, assignedTo: assigneeId, status: 'To Do' });
    render();
  });
  document.getElementById('cancel-create').addEventListener('click', ()=>render());
}

// Employee page
async function renderEmployee(container){
  const tpl = document.getElementById('employee-template');
  container.innerHTML = '';
  container.appendChild(tpl.content.cloneNode(true));
  const listWrap = document.getElementById('employee-list');
  listWrap.innerHTML = '<small>Loading tasks...</small>';
  const tasks = await apiGetTasks();
  const myTasks = tasks.filter(t=>t.assignedTo===currentUser.id);
  listWrap.innerHTML = '';
  if(myTasks.length===0) listWrap.innerHTML = '<p>No assigned tasks</p>';
  myTasks.forEach(t=>{ listWrap.appendChild(renderTaskForEmployee(t)); });
}

function renderTaskForEmployee(task){
  const div = document.createElement('div'); div.className='task';
  const meta = document.createElement('div'); meta.innerHTML = `<strong>${task.title}</strong><div class="meta">Status: <span class="status-badge ${task.status==='Done'? 'done':''}">${task.status}</span></div>`;
  const actions = document.createElement('div');
  const btn = document.createElement('button'); btn.textContent = task.status==='Done' ? 'Mark To Do' : 'Mark Done';
  btn.addEventListener('click', async ()=>{ const newStatus = task.status==='Done'? 'To Do':'Done'; await apiUpdateTask(task.id,{status:newStatus}); render(); });
  actions.appendChild(btn);
  div.appendChild(meta); div.appendChild(actions);
  return div;
}

// Initialize and listen for hash changes
window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', ()=>{
  render();
});

// Expose for debugging
window._MOCK = MOCK;