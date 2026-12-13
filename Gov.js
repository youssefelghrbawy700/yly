/* gov.js — بيحدد المحافظة (مشروع Supabase) قبل ما التطبيق يشتغل، وبعدها بيحمّل app.js.
   الأولوية: ?g=slug  ←  آخر اختيار محفوظ  ←  لو فيه محافظة واحدة جاهزة  ←  شاشة الاختيار.
   ?pick=1 بيفتح شاشة الاختيار دايمًا. لو registry.js مش موجود التطبيق بيشتغل زي الأول (الدقهلية). */
(function(root){
  var KEY="yly_gov";
  function ready(g){return !!(g&&g.url&&g.key&&/^https:\/\//.test(g.url))}
  /* الترتيب: ?pick (شاشة الاختيار) ← ?g=slug ← دومين المحافظة (hosts) ← (تطبيق مثبّت: آخر اختيار) ← DEFAULT_GOV ← آخر اختيار ← محافظة وحيدة ← شاشة الاختيار.
     ?g= لمحافظة مش جاهزة بيفتح شاشة الاختيار (مش بيفتح محافظة تانية بالغلط). */
  function resolve(govs,search,stored,ctx){
    ctx=ctx||{};
    var rd=(govs||[]).filter(ready),q=new URLSearchParams(search||"");
    var by=function(s){for(var i=0;i<rd.length;i++)if(rd[i].slug===s)return rd[i];return null};
    if(q.has("pick"))return{pick:true,list:rd};
    var want=q.get("g");
    if(want)return by(want)?{gov:by(want),save:true}:{pick:true,list:rd,bad:want};
    var h=String(ctx.host||"").toLowerCase();
    if(h)for(var i=0;i<rd.length;i++){var hs=rd[i].hosts||[];for(var j=0;j<hs.length;j++)if(String(hs[j]).toLowerCase()===h)return{gov:rd[i]}}
    if(ctx.standalone&&stored&&by(stored))return{gov:by(stored)};      // تطبيق مثبّت: start_url واحد، فنفتكر آخر محافظة
    if(ctx.def&&by(ctx.def))return{gov:by(ctx.def)};
    if(stored&&by(stored))return{gov:by(stored)};
    if(rd.length===1)return{gov:rd[0],save:true};
    return{pick:true,list:rd}}
  function cleanUrl(){                       // شيل g و pick من العنوان وسيب باقي الباراميترات (زي ?form=)
    var q=new URLSearchParams(location.search);q.delete("pick");          // ?g= بيفضل في العنوان عشان الريفريش يرجّع لنفس المحافظة
    var s=q.toString();return location.pathname+(s?"?"+s:"")+location.hash}
  if(typeof module!=="undefined"&&module.exports){module.exports={resolve:resolve,ready:ready};return}
  if(!root.document)return;

  var V=((document.currentScript&&document.currentScript.src||"").match(/[?&]v=([^&]+)/)||[])[1]||"";
  function boot(){var s=document.createElement("script");s.src="app.js"+(V?"?v="+V:"");document.body.appendChild(s)}
  function store(k,v){try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}}
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  root.GOV_SWITCH=function(){store(KEY,null);location.href=location.pathname+"?pick=1"};

  var govs=root.GOVS;
  if(!Array.isArray(govs)||!govs.some(ready)){boot();return}      // من غير سجل محافظات: الوضع القديم

  var standalone=false;try{standalone=(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true}catch(e){}
  var r=resolve(govs,location.search,get(KEY),{host:location.hostname,def:root.DEFAULT_GOV,standalone:standalone});
  if(r.gov){
    if(r.save)store(KEY,r.gov.slug);
    root.GOV=r.gov;
    try{history.replaceState(null,"",cleanUrl())}catch(e){}
    document.title=r.gov.org||document.title;
    ["apple-mobile-web-app-title","application-name"].forEach(function(n){var m=document.querySelector('meta[name="'+n+'"]');if(m)m.setAttribute("content",r.gov.org||"")});
    boot();return}

  /* شاشة اختيار المحافظة */
  var css="#gov-pick{position:fixed;inset:0;z-index:99999;overflow:auto;background:#0a1226;color:#fff;font-family:Cairo,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:24px;text-align:center}"+
    "#gov-pick img{width:84px;height:84px;object-fit:contain}#gov-pick h1{margin:0;font-size:22px}#gov-pick p{margin:0;opacity:.75;font-size:14px}"+
    "#gov-pick .gg{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;width:min(560px,100%)}"+
    "#gov-pick button{border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;border-radius:14px;padding:14px 10px;font:inherit;font-size:16px;font-weight:700;cursor:pointer}"+
    "#gov-pick .gh{color:#9db8ff;font-size:14px;text-decoration:none;margin-top:4px}"+
    "#gov-pick button small{display:block;font-weight:400;opacity:.7;font-size:12px;margin-top:2px}#gov-pick button[disabled]{opacity:.4;cursor:default}";
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
  var box=document.createElement("div");box.id="gov-pick";box.setAttribute("data-nt","");
  box.innerHTML='<img src="logo.png" alt="" onerror="this.remove()"><h1>اختار محافظتك<br><small style="font-weight:400;font-size:15px;opacity:.8">Choose your governorate</small></h1><p>هتفضل محفوظة على جهازك · Saved on this device</p><div class="gg"></div><a class="gh" href="/admin/">🌍 للأدمن: دخول كل المحافظات · Admin: all governorates</a>';
  var grid=box.querySelector(".gg");
  govs.forEach(function(g){
    var b=document.createElement("button"),ok=ready(g);
    b.innerHTML=(g.ar||g.slug)+"<small>"+(g.en||"")+(ok?"":" · قريبًا / soon")+"</small>";
    b.disabled=!ok;
    if(ok)b.onclick=function(){store(KEY,g.slug);var q=new URLSearchParams(location.search);q.delete("pick");q.set("g",g.slug);location.replace(location.pathname+"?"+q.toString()+location.hash)};
    grid.appendChild(b)});
  document.body.appendChild(box);
})(typeof window!=="undefined"?window:this);
