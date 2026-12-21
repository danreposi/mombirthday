(function(){
'use strict';
var cenas=[].slice.call(document.querySelectorAll('[data-cena]'));
var i=0,passo=0;
var $=function(id){return document.getElementById(id)};
var topo=$('topo'),nav=$('nav'),prog=$('progresso'),bp=$('proximo'),bv=$('voltar');

/* Fotos: troque/adicione nomes aqui (arquivos em assets/images/) */
var FOTOS=['foto-04.jpg','foto-02.jpg','foto-03.jpg','foto-01.jpg','foto-05.jpg','foto-06.jpg','foto-07.jpg','foto-08.jpg'];
var album=$('album');
FOTOS.forEach(function(n,k){
  var f=document.createElement('figure');f.style.setProperty('--d',(k*.12)+'s');
  var im=new Image();im.src='assets/images/'+n;im.alt='Fotografia da Joyce';im.loading='lazy';im.decoding='async';
  im.onerror=function(){f.classList.add('vazia');im.remove()};
  f.appendChild(im);album.appendChild(f);
});

/* Flores */
var POS={
 abertura:[[8,12,90,-10,0],[88,8,110,15,.3],[50,4,70,5,.6],[12,78,120,-20,.4],[90,82,100,25,.7],[48,92,80,0,1],[2,46,70,30,.9],[98,48,75,-25,1.1]],
 final:[[10,10,100,-10,.3],[90,12,120,15,.6],[6,50,90,20,.9],[94,52,90,-20,1.2],[14,88,130,-15,1.5],[86,90,110,10,1.8],[50,6,80,0,2.1],[50,96,90,5,2.4]]};
var COR=['#d9a5a8','#c98f93','#e6bfc0','#d2a99b'];
function flor(t,c){
  var p='';for(var k=0;k<8;k++)p+='<ellipse cx="50" cy="26" rx="10" ry="22" transform="rotate('+(k*45)+' 50 50)"/>';
  return '<svg viewBox="0 0 100 100" width="'+t+'" height="'+t+'"><g fill="'+c+'" fill-opacity=".82" stroke="#fff" stroke-opacity=".5" stroke-width=".8">'+p+'</g><circle cx="50" cy="50" r="7" fill="#b89a5e"/><circle cx="50" cy="50" r="2.5" fill="#f3e6c4"/></svg>';
}
function folha(t){return '<svg viewBox="0 0 40 80" width="'+t*.35+'" height="'+t*.7+'"><path d="M20 78C4 55 4 25 20 2c16 23 16 53 0 76z" fill="#a9b49a"/><path d="M20 78V10" stroke="#fff" stroke-opacity=".5" fill="none"/></svg>'}
var CAM={
 abertura:[['rosa-1',-14,0,50,-25,0,0,'t'],['rosa-3',66,-4,34,15,3,.3,'t'],['rosa-2',62,56,46,12,0,.5,'f'],['rosa-3',-8,66,30,-20,5,.7,'f'],['rosa-2',-10,36,20,25,2,.9,'t']],
 final:[['rosa-1',-14,4,48,-20,0,.2,'t'],['rosa-2',64,0,44,18,0,.5,'t'],['rosa-3',-8,64,38,10,0,.8,'f'],['rosa-1',70,66,40,150,0,1,'f'],['rosa-3',38,82,26,0,4,1.2,'f']]};
var EXT=['png','webp'];
function plantar(){
  document.querySelectorAll('[data-flores]').forEach(function(box){
    box.innerHTML='';var cfg=CAM[box.dataset.flores],feitos=0,vistos=0;
    cfg.forEach(function(f){
      var im=new Image();im.className='fl '+f[7];im.alt='';
      im.style.cssText='left:'+f[1]+'%;top:'+f[2]+'%;width:min('+f[3]+'vw,'+(f[3]*8)+'px);--r:'+f[4]+'deg;animation-delay:'+f[6]+'s,'+f[6]+'s;'+(f[5]?'filter:blur('+f[5]+'px) drop-shadow(0 18px 16px rgba(80,35,40,.25))':'');
      im.onload=function(){feitos++;box.appendChild(im);fim()};
      im.onerror=function(){fim()};
      im.src='assets/flores/'+f[0]+'.png';
    });
    function fim(){vistos++;if(vistos===cfg.length&&!feitos)plantarSVG(box)}
  });
}
function plantarSVG(box){
  POS[box.dataset.flores].forEach(function(f,k){
    var d=document.createElement('div');d.className='flor';
    d.style.cssText='left:calc('+f[0]+'% - '+f[2]/2+'px);top:calc('+f[1]+'% - '+f[2]/2+'px);--r:'+f[3]+'deg;animation-delay:'+f[4]+'s';
    d.innerHTML=flor(f[2],COR[k%COR.length]);box.appendChild(d);
  });
}
function passos(){return cenas[i].querySelectorAll('[data-passo]')}
function mostrar(n){
  i=n;passo=0;
  cenas.forEach(function(c,k){c.classList.toggle('ativa',k===i)});
  cenas[i].scrollTop=0;
  var ps=passos();ps.forEach(function(p,k){p.classList.toggle('on',k===0)});
  var emCena=i>0&&i<cenas.length-1;
  topo.hidden=i===0;nav.hidden=!emCena;
  if(i===0||i===cenas.length-1)plantar();
  prog.textContent=emCena?'Cena '+i+' de '+(cenas.length-2):'';
  bv.style.visibility=i>1?'visible':'hidden';
  rotulo();
}
function rotulo(){
  var ps=passos();
  bp.textContent=ps.length&&passo<ps.length-1?'Próxima mensagem':
    i===1?'Continuar':i===2?'Continuar lendo':i===3?'Continuar':i===4?'Ler a carta':'Continuar';
  if(i===cenas.length-2)bp.textContent='Ver o final';
}
bp.onclick=function(){
  var ps=passos();
  if(ps.length&&passo<ps.length-1){ps[passo].classList.remove('on');passo++;ps[passo].classList.add('on');rotulo();return}
  if(i<cenas.length-1)mostrar(i+1);
};
bv.onclick=function(){
  var ps=passos();
  if(ps.length&&passo>0){ps[passo].classList.remove('on');passo--;ps[passo].classList.add('on');rotulo();return}
  if(i>1)mostrar(i-1);
};
$('comecar').onclick=function(){mostrar(1)};
$('recomecar').onclick=function(){mostrar(0)};

/* Música (opcional) */
var audio=new Audio('assets/audio/piano.mp3');audio.loop=true;audio.volume=.5;audio.preload='none';
var bm=$('btnMusica'),vol=$('volume'),tocando=false;
audio.onerror=function(){$('musica').hidden=true};
bm.onclick=function(){
  if(tocando){audio.pause();tocando=false;bm.textContent='Ligar música';return}
  audio.play().then(function(){tocando=true;bm.textContent='Desligar música'}).catch(function(){$('musica').hidden=true});
};
vol.oninput=function(){audio.volume=+vol.value};

mostrar(0);
})();
