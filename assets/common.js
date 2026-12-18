// 西安膜世界 官网公共脚本 v1 (2026-12-16) — 微信弹窗
(function(){
  var WX = '15349265326';
  var style = document.createElement('style');
  style.textContent =
    '#wxmask{position:fixed;inset:0;background:rgba(0,0,0,.5);display:none;z-index:998}' +
    '#wxpop{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:#fff;border-radius:20px;padding:28px 24px;width:300px;max-width:88vw;display:none;z-index:999;text-align:center;font-family:inherit}' +
    '#wxpop h3{font-size:20px;margin-bottom:10px;color:#1F2937}' +
    '#wxpop p{font-size:15px;color:#6B7280;margin-bottom:8px}' +
    '#wxnum{font-size:24px;font-weight:900;color:#1890FF;letter-spacing:1px;margin:10px 0 16px}' +
    '#wxpop .btns{display:flex;gap:10px;justify-content:center}' +
    '#wxpop button{border:none;border-radius:999px;padding:10px 22px;font-size:16px;font-weight:700;cursor:pointer}' +
    '#wxcopy{background:#FF7A00;color:#fff}' +
    '#wxclose{background:#EEF2F7;color:#6B7280}';
  document.head.appendChild(style);

  var mask=document.createElement('div'); mask.id='wxmask';
  var pop=document.createElement('div'); pop.id='wxpop';
  pop.innerHTML='<h3>加微信联系我们</h3><p>手机店合作 / 工厂选品 / 到店咨询<br>同号：15349265326</p><div id="wxnum">'+WX+'</div><div class="btns"><button id="wxcopy">一键复制</button><button id="wxclose">关闭</button></div>';
  mask.appendChild(pop);
  document.body.appendChild(mask);

  function show(){ mask.style.display='block'; pop.style.display='block'; }
  function hide(){ mask.style.display='none'; pop.style.display='none'; }
  function copy(cb){
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(WX).then(cb,fallback);}else{fallback();}
    function fallback(){
      var t=document.createElement('textarea');t.value=WX;document.body.appendChild(t);t.select();
      try{document.execCommand('copy');}catch(e){}
      document.body.removeChild(t);cb();
    }
  }
  window.showWx=show; window.hideWx=hide;
  window.copyWx=function(){copy(function(){var b=document.getElementById('wxcopy');b.textContent='已复制 ✓';setTimeout(function(){b.textContent='一键复制';},1500);});};
  mask.addEventListener('click',hide);
  document.getElementById('wxclose').addEventListener('click',hide);
  document.getElementById('wxcopy').addEventListener('click',window.copyWx);
})();

// 页脚行业链接(全站注入,12-17老板定)
(function(){
  var el=document.querySelector('footer .wrap')||document.querySelector('footer');
  if(!el||document.getElementById('flinks'))return;
  var d=document.createElement('div');d.id='flinks';
  d.style.cssText='margin-top:14px;padding-top:12px;border-top:1px solid rgba(0,0,0,.08);font-size:13px;color:#8a94a6;line-height:2';
  d.innerHTML='<span style="margin-right:8px">行业链接：</span>'+
   '<a href="https://www.deepseek.com/" target="_blank" rel="noopener" style="color:#1890FF;margin-right:14px">DeepSeek</a>'+
   '<a href="https://xiaomimimo.com/" target="_blank" rel="noopener" style="color:#1890FF;margin-right:14px">小米MiMo</a>'+
   '<a href="https://www.mi.com/" target="_blank" rel="noopener" style="color:#1890FF;margin-right:14px">小米官网</a>'+
   '<a href="https://www.huawei.com/cn/" target="_blank" rel="noopener" style="color:#1890FF;margin-right:14px">华为官网</a>'+
   '<a href="https://www.apple.com.cn/" target="_blank" rel="noopener" style="color:#1890FF">苹果官网</a>';
  el.appendChild(d);
})();
