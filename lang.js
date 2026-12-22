(function(){
  var ok=["ja", "en"], key="aquatankdiary_lang", def="en";
  var q=new URLSearchParams(location.search).get("lang"), saved=null;
  try{saved=localStorage.getItem(key)}catch(e){}
  var nav=(navigator.language||def).slice(0,2).toLowerCase();
  var l=[q,saved,nav,def].filter(function(x){return ok.indexOf(x)>=0})[0];
  function set(x,keep){
    var r=document.documentElement; r.setAttribute("data-l",x); r.lang=x;
    var t=document.querySelector('meta[name="title-'+x+'"]'); if(t)document.title=t.content;
    document.querySelectorAll(".langs button").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.set===x))});
    if(keep){try{localStorage.setItem(key,x)}catch(e){}}
  }
  document.documentElement.setAttribute("data-l",l);
  document.addEventListener("DOMContentLoaded",function(){
    document.querySelectorAll(".langs button").forEach(function(b){b.addEventListener("click",function(){set(b.dataset.set,true)})});
    set(l,false);
  });
})();
