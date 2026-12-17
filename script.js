// ===== EDIT HERE: add your Google Drive links =====
// folder: the folder's share link
// items: {title, id, photo}  photo = e.g. "photos/ad1.jpg" (put it beside index.html)
// items: {title, id}  id = the part between /d/ and /view in a Drive file link
// Set each file to "Anyone with the link can view".
const WORKS = [
  {name:"Commercial Ads",   folder:"", items:[{title:"Product promo",id:""}]},
  {name:"Educational Ads",  folder:"", items:[{title:"Course marketing reel",id:""}]},
  {name:"Madrasa Chapters", folder:"", items:[{title:"Fiqh and Akhlaq module",id:""}]},
  {name:"School Chapters",  folder:"", items:[{title:"Visual lesson",id:""}]},
  {name:"3D Creations",     folder:"", items:[{title:"3D character render",id:""}]},
  {name:"Drawing Chapter",  folder:"", items:[{title:"Illustrated story",id:""}]},
  {name:"Islamic Content",  folder:"", items:[{title:"Moral short",id:""}]},
  {name:"Comedy",           folder:"", items:[{title:"Character skit",id:""}]}
];
const SERVICES = [
  ["AI video production","Brand promo videos|Cinematic trailers and storytelling|Educational explainers|AI voiceovers in many languages|Viral reels and YouTube Shorts"],
  ["Motion graphics and animation","2D and 3D character animation|Kinetic typography|Logo intros and brand stingers|Product and infographic explainers|Hybrid 3D and 2D effects"],
  ["Graphic and social media design","Posters and event flyers|Instagram carousels|YouTube thumbnails and branding|Brand mascots and character sheets|Ad creatives and brochures"],
  ["AI website development","Landing pages|E-commerce websites|Interactive web experiences|AI-powered website solutions"],
  ["Content creation and strategy","Scriptwriting|Social media content|Creative storytelling|Content calendars|Ad concepts|Podcast visuals and promos"],
  ["AI business solutions","Data entry and organisation|Spreadsheet automation|Data cleaning and analysis|Reports and dashboards|Document processing|Workflow automation"]
];
const COLORS = ["#ffb21c","#ff5a36","#4a12d6","#0b5cff","#19b5fe","#c9246b"];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = id => document.getElementById(id);

SERVICES.forEach(([title,list],i)=>{
  $("serviceList").insertAdjacentHTML("beforeend",
    `<article style="--c:${COLORS[i]}"><h3>${title}</h3><ul><li>${list.split("|").join("</li><li>")}</li></ul></article>`);
  $("select").add(new Option(title));
});

// Illustrated cover, used until you add a real photo
function art(i){
  const icon = ["🛍️","🎓","🕌","🏫","🧊","✏️","🌙","😂"][i];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="${COLORS[(i+2)%6]}"/><circle cx="300" cy="80" r="55" fill="#ffb21c"/><path d="M0 230Q90 90 190 210T400 170V300H0Z" fill="${COLORS[(i+1)%6]}"/><path d="M0 250Q100 200 200 250T400 240V300H0Z" fill="#081c4c"/><text x="150" y="175" font-size="100" text-anchor="middle">${icon}</text></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
// Fade each work picture in when it scrolls into view, then keep it there
const seen = new IntersectionObserver(entries=>entries.filter(e=>e.isIntersecting).forEach((e,i)=>{
  seen.unobserve(e.target);
  gsap.to(e.target,{opacity:1,y:0,scale:1,duration:.7,delay:i*.12,clearProps:"opacity,transform"});
}),{threshold:.2});
function show(n){ // n = -1 means All Works
  [...$("tabs").children].forEach((b,i)=>b.setAttribute("aria-pressed",i===n+1));
  $("gallery").replaceChildren(...(n<0?WORKS:[WORKS[n]]).flatMap((c,k)=>c.items.map(item=>{
    const i = n<0?k:n, b = document.createElement("button");
    b.textContent = n<0 ? c.name : item.title;
    const pics = [item.photo, item.id && `https://drive.google.com/thumbnail?id=${item.id}&sz=w800`].filter(Boolean);
    b.style.setProperty("--bg", [...pics.map(u=>`url("${u}")`), art(i)].join(","));
    b.onclick = ()=>{
      $("ptitle").textContent = item.title;
      $("pbody").innerHTML = item.id
        ? `<iframe src="https://drive.google.com/file/d/${item.id}/preview" allow="autoplay" allowfullscreen></iframe>`
        : "<p>This sample is being added. Contact us to see it on WhatsApp.</p>";
      $("popup").showModal();
    };
    return b;
  })));
  if(window.gsap && !calm) [...$("gallery").children].forEach(card=>{
    gsap.set(card,{opacity:0,y:50,scale:.92});
    seen.observe(card);
  });
  requestAnimationFrame(()=>window.ScrollTrigger && ScrollTrigger.refresh());
  const link = n<0 ? "" : WORKS[n].folder;
  $("folder").hidden = !link;
  if(link) $("folder").href = link;
}
["All Works",...WORKS.map(w=>w.name)].forEach((name,i)=>{
  const b = document.createElement("button");
  b.textContent = name; b.onclick = ()=>show(i-1); $("tabs").append(b);
});
show(-1);

$("close").onclick = ()=>$("popup").close();
$("popup").onclose = ()=>$("pbody").innerHTML = "";
$("form").onsubmit = e=>{
  e.preventDefault();
  const f = e.target.elements;
  const text = `Hello AI Dweep, I am ${f.n.value}. I need: ${f.s.value}. My number: ${f.p.value}`;
  window.open("https://wa.me/919995876116?text="+encodeURIComponent(text),"_blank","noopener");
};

// ===== Motion =====
const links = [...document.querySelectorAll("nav a")];
function spy(){
  document.querySelector("header").classList.toggle("small", scrollY>40);
  const on = links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top < innerHeight/2).pop();
  links.forEach(a=>a.classList.toggle("on",a===on));
  $("pill").style.cssText = on ? `opacity:1;left:${on.offsetLeft}px;width:${on.offsetWidth}px` : "opacity:0";
}
addEventListener("scroll",spy,{passive:true}); addEventListener("resize",spy); spy();

if(window.gsap && !calm){
  gsap.registerPlugin(ScrollTrigger);
  gsap.from("header > a, nav a",{y:-60,opacity:0,stagger:.1,ease:"back.out(2)",clearProps:"opacity,transform"});
  const h1 = document.querySelector("h1");
  h1.innerHTML = h1.textContent.split(" ").map(w=>`<span class="w">${w}</span>`).join(" ");
  gsap.from(".w",{y:40,opacity:0,rotation:8,stagger:.06,ease:"back.out(1.7)"});
  gsap.utils.toArray("h2, .services article, ol li, .lead").forEach(el=>
    gsap.from(el,{scrollTrigger:{trigger:el,start:"top 90%"},y:60,opacity:0,duration:.7,clearProps:"opacity,transform"}));
  gsap.to(".sea path",{x:i=>i%2?25:-25,scaleX:1.08,transformOrigin:"center",duration:3,yoyo:true,repeat:-1,ease:"sine.inOut",stagger:.4});
  const hero = document.querySelector(".hero");
  hero.addEventListener("pointermove",e=>{
    const x = e.clientX/innerWidth-.5, y = e.clientY/innerHeight-.5;
    gsap.to(".scene img",{rotationY:x*30,rotationX:-y*30,transformPerspective:600});
    gsap.to(".sun",{x:-x*70,y:-y*50});
  });
  hero.addEventListener("pointerdown",e=>{ // splash of bubbles where you tap
    for(let i=0;i<10;i++){
      const d = document.createElement("span"); d.className="drop";
      d.style.background = COLORS[i%6]; document.body.append(d);
      gsap.fromTo(d,{x:e.clientX,y:e.clientY},{x:e.clientX+gsap.utils.random(-90,90),y:e.clientY+gsap.utils.random(-90,90),scale:0,duration:.8,onComplete:()=>d.remove()});
    }
  });
  // tilt cards and pull buttons toward the pointer
  document.addEventListener("pointermove",e=>{
    const el = e.target.closest(".services article, .gallery button, .btn, .soc");
    if(!el || e.pointerType!=="mouse") return;
    const r = el.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    const small = el.matches(".btn,.soc");
    gsap.to(el,small?{x:x*12,y:y*10}:{rotationY:x*12,rotationX:-y*12,transformPerspective:700});
    el.onpointerleave = ()=>gsap.to(el,{x:0,y:0,rotationX:0,rotationY:0,clearProps:"transform"});
  });
}
