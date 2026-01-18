async function api(path, opts={}){
  return fetch("http://127.0.0.1:5000"+path, {
    headers: {"Content-Type":"application/json"},
    ...opts
  }).then(r=>r.json());
}

async function loadRealm(realm) {
  const res = await fetch(`realms/${realm}.json`);
  const data = await res.json();

  document.getElementById("story-title").innerText = data.title;
  document.getElementById("story-text").innerText = data.story;
  document.getElementById("editor").value = data.starterCode;
}

function getParam(name){
  const url = new URL(window.location.href);
  return url.searchParams.get(name);
}

document.addEventListener('DOMContentLoaded', ()=>{
  const r = getParam('realm') || 'python';
  loadRealm(r);
});

async function runCode() {
  const code = document.getElementById("editor").value;
  const out = document.getElementById("output");

  const user = localStorage.getItem("cq_user") || "guest";

  // register if first time
  await api("/register", {
    method:"POST",
    body: JSON.stringify({username:user})
  }).catch(()=>{});

  const res = await api("/xp/"+user, {method:"POST"});

  out.innerText = "Running...\n\n" + code +
                  "\n\n✨ XP synced to server! Total: " + res.xp;
}
