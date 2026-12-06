import{f as i}from"./api.CayBgSP2.js";import{L as g}from"./lb.HhLx9kjf.js";import{q as b,b as l,a as c,d as q,E,f as L}from"./ui.D8QI_W5p.js";async function m(){const r=document.getElementById("bq-featured"),e=document.getElementById("bq-home-latest"),a=document.getElementById("bq-home-stats");try{const{data:t,count:s}=await i.listQuotes({limit:7}),h=await i.listScholars(),p=await i.listCategories(),f=new Map(h.data.map(n=>[n.id,n])),u=new Map(p.data.map(n=>[n.id,n])),o=t[0]??null;if(r&&(r.innerHTML=o?`<div class="featured-plate">${b(o,f.get(o.scholarId)??null,u.get(o.categoryId)??null)}</div>`:l("The collection is being gathered — the first preserved quotes appear here soon.")),e){const n=t.slice(o?1:0,7);e.innerHTML=n.length>0?n.map(d=>b(d,f.get(d.scholarId)??null,u.get(d.categoryId)??null)).join(""):l("Nothing preserved yet — the scholars' words are being gathered.")}a&&(a.innerHTML=`<strong>${s}</strong> quotes · <strong>${h.data.length}</strong> scholars · <strong>${p.data.length}</strong> categories — sources verified`)}catch(t){const s=t instanceof g?t.message:"network error";r&&(r.innerHTML=c(s,"bq-retry-featured")),e&&(e.innerHTML=c(s,"bq-retry-latest")),document.getElementById("bq-retry-featured")?.addEventListener("click",()=>void m()),document.getElementById("bq-retry-latest")?.addEventListener("click",()=>void m())}}async function y(){const r=document.getElementById("bq-home-cats");if(r)try{const{data:e}=await i.listCategories();if(e.length===0){r.innerHTML=l("Categories are being prepared.");return}r.innerHTML=e.map(a=>q(a)).join("")}catch(e){const a=e instanceof g?e.message:"network error";r.innerHTML=c(a,"bq-retry-cats"),document.getElementById("bq-retry-cats")?.addEventListener("click",()=>void y())}}async function v(){const r=document.getElementById("bq-home-eras");if(r)try{const{data:e}=await i.listScholars(),a=E.map(t=>({era:t,scholars:e.filter(s=>s.era===t)})).filter(t=>t.scholars.length>0);if(a.length===0){r.innerHTML=l("Scholar profiles are being prepared.");return}r.innerHTML=`
        <div class="bq-era-rail" role="list">
          ${a.map(t=>`
            <div class="bq-era-cell" role="listitem">
              <p class="bq-era-label mono">${L(t.era)}</p>
              <div class="era-node" aria-hidden="true"></div>
              <div class="bq-era-people">
                ${t.scholars.slice(0,3).map(s=>`
                  <a class="bq-era-person" href="/scholars/${s.slug}">
                    <span class="arabic bq-person-ar">${s.nameArabic}</span>
                    <span class="bq-person-name">${s.shortName}</span>
                  </a>`).join("")}
                ${t.scholars.length>3?`<a class="bq-era-more mono faint" href="/scholars">+${t.scholars.length-3} more</a>`:""}
              </div>
            </div>`).join("")}
        </div>`}catch(e){const a=e instanceof g?e.message:"network error";r.innerHTML=c(a,"bq-retry-eras"),document.getElementById("bq-retry-eras")?.addEventListener("click",()=>void v())}}m();y();v();
