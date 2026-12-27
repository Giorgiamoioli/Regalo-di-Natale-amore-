// Navigation between independent pages without reloading or losing the selected profile.
const PAGES=["home","materiali","selettore","idee","profilo","diagnosi","manuale","missione"];
const WORKSHOP=["profilo","diagnosi","manuale"];
function resolvePage(raw){const key=String(raw||"").replace(/^#/,"");if(key==="officina")return "profilo";if(["download-guide","stampante"].includes(key))return "manuale";return PAGES.includes(key)?key:"home"}
function initRouter(){
 const views=[...document.querySelectorAll("[data-page]")],menu=document.querySelector(".main-nav"),workshop=document.querySelector(".workshop-menu"),labels={home:"Home",materiali:"Filamenti",selettore:"Scelta",idee:"Idee",profilo:"Profili",diagnosi:"SOS stampa",manuale:"Guida",missione:"Missione segreta"};let current="";
 function render(raw,{focus=false,scroll=true}={}){
  const page=resolvePage(raw),changed=page!==current;current=page;
  for(const view of views)view.hidden=view.dataset.page!==page;
  workshop.hidden=!WORKSHOP.includes(page);
  for(const a of menu.querySelectorAll("a")){const key=a.hash.slice(1);const active=key==="officina"?WORKSHOP.includes(page):key===page||(page==="missione"&&key==="home");if(active)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")}
  for(const a of workshop.querySelectorAll("a")){if(a.hash.slice(1)===page)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")}
  document.title=page==="home"?"FILAMENT.EXE — Il tuo copilota di stampa 3D":labels[page]+" · FILAMENT.EXE";
  if(changed&&scroll)window.scrollTo({top:0,behavior:"instant"});
  const target=document.getElementById(page);
  if(raw==="#stampante"||raw==="stampante")document.getElementById("stampante").open=true;
  if(focus){const heading=target?.querySelector("h1,h2");if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}}
 }
 function navigate(raw){const key=String(raw).replace(/^#/,"");if(location.hash!=="#"+key)history.pushState(null,"","#"+key);render(key,{focus:true});}
 window.filamentNavigate=navigate;
 document.addEventListener("click",ev=>{const link=ev.target.closest("a[href^='#']");if(!link||ev.defaultPrevented||ev.button!==0||ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;const key=link.hash.slice(1);if(!PAGES.includes(key)&&!["officina","download-guide","stampante"].includes(key))return;ev.preventDefault();navigate(key)});
 window.addEventListener("popstate",()=>render(location.hash));window.addEventListener("hashchange",()=>render(location.hash));
 render(location.hash,{scroll:true});document.documentElement.classList.add("routed");
}
if(typeof module!=="undefined"&&module.exports)module.exports={resolvePage};
if(typeof document!=="undefined")initRouter();
