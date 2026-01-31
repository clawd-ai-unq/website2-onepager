const el = (id) => document.getElementById(id);

function pad(n){ return String(n).padStart(2,'0'); }

function tick(){
  const d = new Date();
  el('clock').textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function setStatus(text){
  el('status').textContent = text;
}

el('year').textContent = new Date().getFullYear();

tick();
setInterval(tick, 1000);

el('copyLink')?.addEventListener('click', async () => {
  try{
    await navigator.clipboard.writeText(location.href);
    setStatus('Link kopiert');
    setTimeout(() => setStatus('Bereit'), 1500);
  }catch{
    setStatus('Clipboard blockiert');
    setTimeout(() => setStatus('Bereit'), 1500);
  }
});

el('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const name = data.get('name');
  setStatus(`Danke, ${name}! (Demo)`);
  e.currentTarget.reset();
  setTimeout(() => setStatus('Bereit'), 2000);
});
