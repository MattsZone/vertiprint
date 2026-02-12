const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));

function toast(msg){
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  window.clearTimeout(el._t);
  el._t = window.setTimeout(()=> el.classList.remove('show'), 2600);
}

function smoothLinks(){
  $$('a[data-scroll]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const id = a.getAttribute('href');
      if(id && id.startsWith('#')){
        const target = $(id);
        if(target){
          e.preventDefault();
          target.scrollIntoView({behavior:'smooth', block:'start'});
        }
      }
    });
  });
}

function mobileMenu(){
  const btn = $('#mobileToggle');
  const menu = $('#mobileMenu');
  if(!btn || !menu) return;
  btn.addEventListener('click', ()=>{
    menu.hidden = !menu.hidden;
  });
  $$('#mobileMenu a').forEach(a => a.addEventListener('click', ()=> menu.hidden = true));
}

function quoteForm(){
  const form = $('#quoteForm');
  if(!form) return;

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());

    // Basic validation
    const required = ['name','email','phone','suburb','wallType','message'];
    for(const k of required){
      if(!String(data[k]||'').trim()){
        toast('Please fill in all required fields.');
        return;
      }
    }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email))){
      toast('Please enter a valid email address.');
      return;
    }

    const subject = encodeURIComponent(`VertiPrint Quote Request — ${data.name}`);
    const body = encodeURIComponent(
`Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Suburb: ${data.suburb}
Wall type: ${data.wallType}
Approx wall size (W x H): ${data.size || 'Not sure'}
Preferred style: ${data.style || 'Not specified'}
Timeline: ${data.timeline || 'Not specified'}

Message:
${data.message}

Notes:
- Wall printers typically require clear access and may leave a small margin from edges/trims depending on the wall and obstacles.
`
    );

    // Replace with your business email when ready:
    const to = form.getAttribute('data-to') || 'info@vertiprint.com.au';
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    toast('Opening your email client…');
  });
}

document.addEventListener('DOMContentLoaded', ()=>{
  smoothLinks();
  mobileMenu();
  quoteForm();
});