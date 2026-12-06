import{b as n,L as h}from"./lb.HhLx9kjf.js";import{E as m,b as d,f as p,h as g,a as b}from"./ui.D8QI_W5p.js";async function l(){const r=document.getElementById("bq-scholars-groups");if(r)try{const[a,t]=await Promise.all([n.scanAll("scholars",s=>s.isPublished===!0),n.scanAll("quotes",s=>s.isPublished===!0)]),c=a.slice().sort((s,e)=>(e.deathYearHijri??0)-(s.deathYearHijri??0)),o=new Map;for(const s of t)o.set(s.scholarId,(o.get(s.scholarId)??0)+1);const i=m.map(s=>({era:s,items:c.filter(e=>e.era===s)})).filter(s=>s.items.length>0);if(i.length===0){r.innerHTML=d("Scholar profiles are being prepared — check back soon.");return}r.innerHTML=i.map(s=>`
        <section class="era-group">
          <div class="era-head">
            <h2 class="era-title">${p(s.era)}</h2>
            <span class="mono faint">${s.items.length} ${s.items.length===1?"scholar":"scholars"}</span>
          </div>
          <div class="era-grid">
            ${s.items.map(e=>g(e,o.get(e.id)??0)).join("")}
          </div>
        </section>`).join("")}catch(a){const t=a instanceof h?a.message:"network error";r.innerHTML=b(t,"bq-scholars-retry","The data plane may be warming up — try again shortly."),document.getElementById("bq-scholars-retry")?.addEventListener("click",()=>void l())}}l();
