// Officina richiudibile e scelta guidata a passi
document.addEventListener("click",e=>{const a=e.target.closest('a[href="#profilo"],a[href="#diagnosi"],a[href="#download-guide"],a[href="#stampante"]');if(a)document.getElementById("officina").open=true},true);
if(["#profilo","#diagnosi","#download-guide","#stampante"].includes(location.hash))document.getElementById("officina").open=true;
(()=>{const f=document.getElementById("selector-form"),box=f.querySelector(".selector-fields"),send=f.querySelector('[type=submit]');
const steps=[f.querySelector(".purpose-field"),...box.querySelectorAll("label")];let now=0;
const btn=(t,fn)=>{const b=document.createElement("button");b.type="button";b.textContent=t;b.onclick=fn;return b};
const back=btn("← Indietro",()=>go(now-1)),next=btn("Avanti →",()=>go(1));back.className=next.className="step-nav";
function go(i){now=i;steps.forEach((s,k)=>s.hidden=k!==i);f.querySelector(".project-name").hidden=i!==0;next.hidden=i!==0;back.hidden=i===0;if(i>0)steps[i].querySelector("button").focus({preventScroll:true})}
box.querySelectorAll("label").forEach((l,k)=>{const s=l.querySelector("select"),g=document.createElement("div");g.className="step-cards";s.hidden=true;
[...s.options].forEach(o=>g.append(btn(o.text,e=>{e.preventDefault();s.value=o.value;s.dispatchEvent(new Event("change",{bubbles:true}));mark();k+2<steps.length?go(k+2):f.requestSubmit()})));
const mark=()=>[...g.children].forEach((b,n)=>b.setAttribute("aria-pressed",String(n===s.selectedIndex)));mark();
const wrap=document.createElement("div");wrap.append(l.firstChild,s,g);l.replaceWith(wrap);steps[k+1]=wrap});
send.hidden=true;box.after(back,next);box.style.display="block";go(0)})();
