const grid=document.getElementById("projectGrid"),filters=document.getElementById("filters"),empty=document.getElementById("emptyNote");
const categories=["All",...new Set((PROJECTS||[]).map(p=>p.category))];
let current="All";
function safeText(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function embedUrl(raw){
  try{
    const u=new URL(raw);
    if(u.hostname.includes("youtu.be")) return "https://www.youtube.com/embed/"+u.pathname.slice(1)+"?autoplay=1&rel=0";
    if(u.hostname.includes("youtube.com")){
      if(u.pathname.startsWith("/embed/")) return raw;
      const id=u.searchParams.get("v");
      if(id) return "https://www.youtube.com/embed/"+id+"?autoplay=1&rel=0";
      if(u.pathname.startsWith("/shorts/")) return "https://www.youtube.com/embed/"+u.pathname.split("/")[2]+"?autoplay=1&rel=0";
    }
    if(u.hostname.includes("drive.google.com")){
      const m=raw.match(/\/file\/d\/([^/]+)/)||raw.match(/[?&]id=([^&]+)/);
      if(m) return "https://drive.google.com/file/d/"+m[1]+"/preview";
    }
  }catch(e){}
  return raw;
}
function renderFilters(){
 filters.innerHTML=categories.map(c=>`<button class="filter ${c===current?"active":""}" data-cat="${safeText(c)}">${safeText(c)}</button>`).join("");
 filters.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{current=b.dataset.cat;renderFilters();renderProjects();}));
}
function renderProjects(){
 const list=(PROJECTS||[]).filter(p=>current==="All"||p.category===current);
 grid.innerHTML=list.map((p,i)=>`<article class="project-card" data-index="${(PROJECTS||[]).indexOf(p)}"><div class="project-thumb" style="background-image:url('${safeText(p.thumbnail||"")}')"><span class="play">▶</span></div><div class="project-info"><small>${safeText(p.category)}</small><h3>${safeText(p.title)}</h3><p>${safeText(p.description||"Click to watch this edit.")}</p></div></article>`).join("");
 empty.hidden=list.length>0;
 grid.querySelectorAll(".project-card").forEach(card=>card.addEventListener("click",()=>openProject(PROJECTS[Number(card.dataset.index)])));
}
const modal=document.getElementById("videoModal"),content=document.getElementById("modalContent");
function openProject(p){
 if(!p||!p.video)return;
 const src=embedUrl(p.video);
 if(src.includes("youtube.com/embed/")||src.includes("drive.google.com/file/d/")){
  content.innerHTML=`<iframe src="${safeText(src)}" title="${safeText(p.title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
 }else{
  content.innerHTML=`<video src="${safeText(src)}" controls autoplay playsinline></video>`;
 }
 modal.classList.add("open");modal.setAttribute("aria-hidden","false");
}
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");content.innerHTML="";}
document.getElementById("modalClose").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
const details=window.SITE_DETAILS||{};
if(details.email&& !details.email.startsWith("YOUR_")){document.getElementById("emailText").textContent=details.email;document.getElementById("emailLink").href="mailto:"+details.email;}
if(details.instagram&& !details.instagram.startsWith("YOUR_")){document.getElementById("instaText").textContent="@"+details.instagram.replace(/^@/,"");document.getElementById("instaLink").href=details.instagramUrl||"https://www.instagram.com/"+details.instagram.replace(/^@/,"")+"/";}
if(details.whatsapp&& !details.whatsapp.startsWith("YOUR_")){document.getElementById("whatsappText").textContent=details.whatsapp;document.getElementById("whatsappLink").href="https://wa.me/"+details.whatsapp.replace(/\D/g,"");}
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("nav").classList.toggle("show"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("show")));
renderFilters();renderProjects();