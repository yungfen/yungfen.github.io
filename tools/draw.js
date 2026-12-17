(function(){
var ID='__yf_draw__';
var old=document.getElementById(ID);
if(old){old.__close();return;}
var MAC=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent||''),KZ=MAC?'⌘Z':'Ctrl+Z',KSZ=MAC?'⌘⇧Z':'Ctrl+Shift+Z',KV=MAC?'⌘V':'Ctrl+V',KSHOT=MAC?'⌘+Control+Shift+4':'Win+Shift+S';var THEME=window.__yfDrawTheme||'A';var VIA_CLAUDE=!!window.__yfDrawViaClaude;
var dpr=window.devicePixelRatio||1;
var root=document.createElement('div');root.id=ID;
root.style.cssText='position:fixed;inset:0;z-index:2147483646;pointer-events:none;';
function setH(el,html){while(el.firstChild)el.removeChild(el.firstChild);var NS='http://www.w3.org/2000/svg',stack=[el],re=/<(\/?)([a-zA-Z][\w-]*)((?:\s+[\w:-]+(?:="[^"]*")?)*)\s*(\/?)>|([^<]+)/g,m;
 function isSvg(n){return n.namespaceURI===NS;}
 while((m=re.exec(html))){var top=stack[stack.length-1];
  if(m[5]!=null){top.appendChild(document.createTextNode(m[5].replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&nbsp;/g,'\u00a0').replace(/&amp;/g,'&')));continue;}
  if(m[1]){if(stack.length>1)stack.pop();continue;}
  var tag=m[2],n=(tag==='svg'||(top.nodeType===1&&isSvg(top)))?document.createElementNS(NS,tag):document.createElement(tag);
  var ar=/([\w:-]+)(?:="([^"]*)")?/g,a;while((a=ar.exec(m[3]))){if(a[1]==='style')n.style.cssText=a[2]||'';else n.setAttribute(a[1],a[2]||'');}
  top.appendChild(n);if(!m[4]&&!/^(br|hr|img|input)$/.test(tag))stack.push(n);}}
function HT(el){return {set h(v){setH(el,v);}};}

var cv=document.createElement('canvas');
cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:auto;cursor:crosshair;touch-action:none;';
root.appendChild(cv);
var mzLayer=document.createElement('div');mzLayer.style.cssText='position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;';root.insertBefore(mzLayer,cv);
var notesLayer=document.createElement('div');
notesLayer.style.cssText='position:absolute;left:0;top:0;width:0;height:0;';
root.appendChild(notesLayer);
var ctx=cv.getContext('2d');
var items=[],cur=null,color='#ef4444',width=4,dash='solid',tbg='none',fsize=22,lastNote=null,mode='pen',active=true,undoS=[],redoS=[],sel=null,act=null;
function snap(){undoS.push(JSON.stringify(items));if(undoS.length>100)undoS.shift();redoS=[];}
function save(){}
window.__yfDrawNotes=function(){return items.filter(function(i){return i.note&&i.text.trim();}).map(function(i){return i.text;});};
function undo(){sel=null;if(!undoS.length)return;redoS.push(JSON.stringify(items));items=JSON.parse(undoS.pop());changed();}
function redo(){sel=null;if(!redoS.length)return;undoS.push(JSON.stringify(items));items=JSON.parse(redoS.pop());changed();}
function changed(){save();renderNotes();redraw();refreshBtns();}
function size(){cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;redraw();}
function isMark(s){return s.m==='check'||s.m==='cross'||s.m==='num';}
function markR(s){var a=s.p[0],b=s.p[s.p.length-1];return Math.max(s.m==='num'?11+s.w*1.5:10+s.w*2.5,Math.hypot(b[0]-a[0],b[1]-a[1]))*(s.k||1);}
function bbox(s){var a=s.p[0],b=s.p[s.p.length-1];
 if(isMark(s)){var r=markR(s);return[a[0]-r,a[1]-r,a[0]+r,a[1]+r];}
 var P=(s.m==='pen'||s.m==='hl')?s.p:[a,b],x0=1/0,y0=1/0,x1=-1/0,y1=-1/0;
 P.forEach(function(p){x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1]);});return[x0,y0,x1,y1];}
function inBox(s,q,pad){var b=bbox(s);return q[0]>=b[0]-pad&&q[0]<=b[2]+pad&&q[1]>=b[1]-pad&&q[1]<=b[3]+pad;}
function redraw(){
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,innerWidth,innerHeight);
 var ox=-scrollX,oy=-scrollY;
 notesLayer.style.transform='translate('+ox+'px,'+oy+'px)';
 mzLayer.style.transform='translate('+ox+'px,'+oy+'px)';mzLayer.textContent='';
 items.concat(cur&&cur.p?[cur]:[]).forEach(function(s){
  if(!s.p||s.p.length<1)return;
  if(s.m==='blur'){var bb=bbox(s),d=document.createElement('div');d.style.cssText='position:absolute;left:'+bb[0]+'px;top:'+bb[1]+'px;width:'+(bb[2]-bb[0])+'px;height:'+(bb[3]-bb[1])+'px;border-radius:6px;-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);background:rgba(160,160,160,.18);';mzLayer.appendChild(d);
   if(s===cur){ctx.save();ctx.setLineDash([5,4]);ctx.lineWidth=1.5;ctx.strokeStyle='#6b7280';ctx.strokeRect(bb[0]+ox,bb[1]+oy,bb[2]-bb[0],bb[3]-bb[1]);ctx.restore();}return;}
  ctx.globalAlpha=s.m==='hl'?0.35:1;
  ctx.strokeStyle=s.c;ctx.lineWidth=s.m==='hl'?s.w*4:s.w;
  ctx.lineCap=s.m==='hl'?'butt':'round';ctx.lineJoin='round';
  var lw=ctx.lineWidth;ctx.setLineDash(s.d==='dash'?[lw*3,lw*2]:s.d==='dot'?[0.01,lw*2]:[]);if(s.d==='dot')ctx.lineCap='round';
  ctx.beginPath();
  var a=s.p[0],b=s.p[s.p.length-1];
  if(s.m==='rect'){ctx.strokeRect(a[0]+ox,a[1]+oy,b[0]-a[0],b[1]-a[1]);}
  else if(s.m==='cover'){ctx.setLineDash([]);ctx.fillStyle=s.c;ctx.beginPath();var cx0=Math.min(a[0],b[0])+ox,cy0=Math.min(a[1],b[1])+oy,cw0=Math.abs(b[0]-a[0]),ch0=Math.abs(b[1]-a[1]);if(ctx.roundRect)ctx.roundRect(cx0,cy0,cw0,ch0,Math.min(6,cw0/2,ch0/2));else ctx.rect(cx0,cy0,cw0,ch0);ctx.fill();}
  else if(s.m==='ellipse'){ctx.ellipse((a[0]+b[0])/2+ox,(a[1]+b[1])/2+oy,Math.abs(b[0]-a[0])/2,Math.abs(b[1]-a[1])/2,0,0,7);ctx.stroke();}
  else if(s.m==='num'){ctx.setLineDash([]);var nr=markR(s);ctx.fillStyle=s.c;ctx.beginPath();ctx.arc(a[0]+ox,a[1]+oy,nr,0,7);ctx.fill();ctx.lineWidth=Math.max(1.5,nr*0.12);ctx.strokeStyle='#fff';ctx.stroke();
   ctx.fillStyle='#fff';ctx.font='700 '+Math.round(nr*(s.n>9?1:1.2))+'px -apple-system,system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(s.n),a[0]+ox,a[1]+oy+nr*0.06);}
  else if(s.m==='check'||s.m==='cross'){ctx.setLineDash([]);ctx.lineCap='round';var cx=a[0]+ox,cy=a[1]+oy,r=markR(s),st=s.st||'line',k=st==='line'?2:1;
   if(st==='solid'){ctx.fillStyle=s.c;ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();ctx.strokeStyle='#fff';}
   else if(st==='square'){ctx.fillStyle=s.c;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(cx-r,cy-r,r*2,r*2,r*0.6);else ctx.rect(cx-r,cy-r,r*2,r*2);ctx.fill();ctx.strokeStyle='#fff';}
   else if(st==='ring'){ctx.lineWidth=Math.max(2,r*0.17);ctx.beginPath();ctx.arc(cx,cy,r-ctx.lineWidth/2,0,7);ctx.stroke();}
   ctx.lineWidth=Math.max(2.5,r*(st==='line'?0.26:0.22));ctx.beginPath();
   if(s.m==='check'){ctx.moveTo(cx-r*0.45*k,cy+r*0.03*k);ctx.lineTo(cx-r*0.12*k,cy+r*0.36*k);ctx.lineTo(cx+r*0.45*k,cy-r*0.33*k);}else{var q=r*0.33*k;ctx.moveTo(cx-q,cy-q);ctx.lineTo(cx+q,cy+q);ctx.moveTo(cx+q,cy-q);ctx.lineTo(cx-q,cy+q);}ctx.stroke();}
  else if(s.m==='arrow'){var x1=a[0]+ox,y1=a[1]+oy,x2=b[0]+ox,y2=b[1]+oy,ang=Math.atan2(y2-y1,x2-x1),L=8+s.w*3;
   ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.setLineDash([]);ctx.beginPath();ctx.moveTo(x2-L*Math.cos(ang-0.45),y2-L*Math.sin(ang-0.45));ctx.lineTo(x2,y2);ctx.lineTo(x2-L*Math.cos(ang+0.45),y2-L*Math.sin(ang+0.45));ctx.stroke();}
  else{
   ctx.moveTo(a[0]+ox,a[1]+oy);
   for(var i=1;i<s.p.length;i++)ctx.lineTo(s.p[i][0]+ox,s.p[i][1]+oy);
   if(s.p.length===1)ctx.lineTo(a[0]+ox+0.1,a[1]+oy);
   ctx.stroke();
  }
 });
 ctx.globalAlpha=1;ctx.setLineDash([]);
 if(sel&&sel.p&&items.indexOf(sel)>=0){var sb2=bbox(sel),px=6;ctx.save();ctx.lineWidth=1.5;ctx.strokeStyle='#3b82f6';ctx.setLineDash([5,4]);ctx.strokeRect(sb2[0]+ox-px,sb2[1]+oy-px,sb2[2]-sb2[0]+px*2,sb2[3]-sb2[1]+px*2);(function(){var bx=sb2[2]+ox+px,by=sb2[1]+oy-px;ctx.save();ctx.setLineDash([]);ctx.shadowColor='rgba(0,0,0,.25)';ctx.shadowBlur=4;ctx.fillStyle='#ef4444';ctx.beginPath();ctx.arc(bx,by,9,0,6.2832);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(bx-3.5,by-3.5);ctx.lineTo(bx+3.5,by+3.5);ctx.moveTo(bx+3.5,by-3.5);ctx.lineTo(bx-3.5,by+3.5);ctx.stroke();ctx.restore();})();
  ctx.setLineDash([]);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(sb2[2]+ox+px,sb2[3]+oy+px,6,0,7);ctx.fill();ctx.stroke();ctx.restore();}
}
function pt(e){return[e.clientX+scrollX,e.clientY+scrollY];}
cv.addEventListener('pointerdown',function(e){
 if(menus.some(function(m){return m.classList.contains('open');})){closeMenus();return;}
 cv.setPointerCapture(e.pointerId);
 if(mode==='eraser'){snap();cur={erasing:1,hit:0};erase(e);return;}
 if(mode==='text'){var ae=document.activeElement;if(ae&&notesLayer.contains(ae)){ae.blur();return;}e.preventDefault();addNote(pt(e));return;}
 if(mode==='comment'){e.preventDefault();openComment(e.clientX,e.clientY,pt(e));return;}
 if(mode==='select'){var q=pt(e);closeMenus();
  if(sel&&sel.p&&items.indexOf(sel)>=0){var hb=bbox(sel);if(Math.hypot(q[0]-hb[2]-6,q[1]-hb[1]+6)<13){snap();items=items.filter(function(i){return i!==sel;});sel=null;act=null;changed();return;}if(Math.hypot(q[0]-hb[2]-6,q[1]-hb[3]-6)<14){act={t:'scale',o:JSON.parse(JSON.stringify(sel)),b:hb,before:JSON.stringify(items),moved:0};return;}}
  var hadNote=sel&&sel.note;sel=null;if(hadNote)renderNotes();for(var i=items.length-1;i>=0;i--){if(items[i].p&&inBox(items[i],q,8)){sel=items[i];break;}}
  act=sel?{t:'move',last:q,before:JSON.stringify(items),moved:0}:null;redraw();return;}
 closeMenus();cur={c:color,w:width,d:dash,m:mode,st:markSt,p:[pt(e)]};
 if(mode==='num'){cur.n=items.reduce(function(m,i){return i.m==='num'?Math.max(m,i.n):m;},0)+1;}
 redraw();});
cv.addEventListener('pointermove',function(e){
 if(act&&sel&&sel.p){var q=pt(e);act.moved=1;
  if(act.t==='move'){var dx=q[0]-act.last[0],dy=q[1]-act.last[1];act.last=q;sel.p.forEach(function(p){p[0]+=dx;p[1]+=dy;});}
  else{var b=act.b,w0=Math.max(8,b[2]-b[0]),h0=Math.max(8,b[3]-b[1]),f=Math.max(0.15,Math.max((q[0]-6-b[0])/w0,(q[1]-6-b[1])/h0));
   sel.p=act.o.p.map(function(p){return[b[0]+(p[0]-b[0])*f,b[1]+(p[1]-b[1])*f];});if(isMark(sel))sel.k=(act.o.k||1)*f;}
  redraw();return;}
 if(!cur)return;
 if(cur.erasing){erase(e);return;}
 cur.p.push(pt(e));redraw();});
function end(){
 if(act){if(act.moved){undoS.push(act.before);if(undoS.length>100)undoS.shift();redoS=[];changed();}act=null;return;}
 if(cur&&cur.erasing){if(!cur.hit)undoS.pop();else changed();}
 else if(cur&&cur.p){snap();items.push(cur);cur=null;changed();}
 cur=null;redraw();}
cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
function erase(e){var q=pt(e),n=items.length;items=items.filter(function(s){
 return !s.p||!(s.p.some(function(p){return Math.hypot(p[0]-q[0],p[1]-q[1])<14;})||((isMark(s)||s.m==='blur'||s.m==='cover')&&inBox(s,q,2)));});
 if(items.length!==n){cur.hit=1;redraw();}}
/* copy / paste a selected mark or note */
var clip=null,pasteN=0;
function copySel(){if(!sel||items.indexOf(sel)<0){toast('先用選取工具點一個畫記或文字');return false;}clip=JSON.stringify(sel);pasteN=0;
 if(sel.note&&sel.text&&navigator.clipboard&&navigator.clipboard.writeText){try{navigator.clipboard.writeText(sel.text).catch(function(){});}catch(e){}}
 toast('✓ 已複製，按 '+KV+' 貼上');return true;}
function pasteClip(){if(!clip){toast('還沒有複製任何畫記');return;}snap();var o=JSON.parse(clip),d=24*(++pasteN);
 if(o.note){o.x+=d;o.y+=d;o.id=Date.now()+''+Math.random();}else{o.p=o.p.map(function(p){return[p[0]+d,p[1]+d];});if(o.m==='num')o.n=items.reduce(function(m,i){return i.m==='num'?Math.max(m,i.n):m;},0)+1;}
 items.push(o);if(mode!=='select')setMode('select');sel=o;changed();}
function dupSel(){if(copySel()){pasteClip();toast('✓ 已複製一份');}}
/* sticky notes */
var NOTE_BG={'#ef4444':'#fee2e2','#f97316':'#ffedd5','#eab308':'#fef9c3','#22c55e':'#dcfce7','#3b82f6':'#dbeafe','#1f2937':'#f3f4f6'};
function tint(c){var m=/^#([0-9a-f]{6})$/i.exec(c||'');if(!m)return '#fef9c3';var n=parseInt(m[1],16),f=function(v){return Math.round(v+(255-v)*0.85);};return 'rgb('+f(n>>16)+','+f((n>>8)&255)+','+f(n&255)+')';}
function addNote(p,txt){snap();var plain=tbg!=='card';var n={note:1,plain:plain?1:0,bg:tbg,size:fsize,x:p[0],y:p[1]-(plain?12:0),c:color,text:txt||'',id:Date.now()+''+Math.random()};items.push(n);changed();if(txt)return n;
 var el=notesLayer.querySelector('[data-id="'+n.id+'"] .t');if(el){el.focus();setTimeout(function(){if(document.activeElement!==el&&items.indexOf(n)>=0)el.focus();},0);}}
var stickyN=0;function addSticky(){closeMenus();if(!active)toggle();var o=(stickyN++%6)*18,old=tbg,oc=color;tbg='card';if(color===pal[0])color='#eab308';addNote([scrollX+innerWidth/2-90+o,scrollY+innerHeight/2-50+o]);tbg=old;color=oc;}
function renderNotes(){
 notesLayer.textContent='';
 items.forEach(function(n){if(!n.note)return;
  var d=document.createElement('div');d.dataset.id=n.id;d.addEventListener('pointerdown',function(ev){if(mode!=='select'||!active)return;if(ev.target&&ev.target.title==='刪除筆記')return;ev.preventDefault();ev.stopPropagation();if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();sel=n;renderNotes();redraw();},true);
  if(n.plain){d.style.cssText='position:absolute;left:'+n.x+'px;top:'+n.y+'px;pointer-events:auto;font:600 '+n.size+'px/1.3 -apple-system,"PingFang TC",system-ui,sans-serif;color:'+n.c+';'+(n.bg==='soft'?'background:'+(NOTE_BG[n.c]||tint(n.c))+';padding:4px 8px;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.08);':'text-shadow:0 0 3px #fff,0 0 3px #fff;')+'';}
  else d.style.cssText='position:absolute;left:'+n.x+'px;top:'+n.y+'px;min-width:150px;max-width:260px;background:'+(NOTE_BG[n.c]||tint(n.c))+';border-left:4px solid '+n.c+';border-radius:10px;box-shadow:0 6px 20px rgba(0,0,0,.18);pointer-events:auto;font:14px/1.5 -apple-system,"PingFang TC",system-ui,sans-serif;color:#1f2937;';
  var h=document.createElement('div');h.style.cssText='display:flex;justify-content:space-between;align-items:center;padding:3px 6px 0 10px;cursor:move;color:#6b7280;font-size:11px;user-select:none;';
  h.textContent='';if(!n.plain){var gr=document.createElement('span');gr.style.cssText='width:22px;height:4px;border-radius:2px;background:rgba(0,0,0,.18);';h.appendChild(gr);}if(n.plain){h.style.cssText='position:absolute;left:-14px;top:0;bottom:0;width:12px;cursor:move;opacity:0;';d.onmouseenter=function(){h.style.opacity=1;h.style.background='rgba(0,0,0,.08)';h.style.borderRadius='4px';};d.onmouseleave=function(){h.style.opacity=0;};}
  var x=document.createElement('span');x.textContent='×';x.title='刪除筆記';x.style.cssText='cursor:pointer;font-size:16px;padding:0 4px;';
  x.onpointerdown=function(ev){ev.stopPropagation();};
  x.onclick=function(){snap();items=items.filter(function(i){return i!==n;});changed();};
  if(!n.plain)h.appendChild(x);else{x.textContent='';x.style.cssText='position:absolute;right:-12px;top:-12px;width:18px;height:18px;border-radius:50%;background:#ef4444;box-shadow:0 1px 4px rgba(0,0,0,.25);cursor:pointer;display:'+(sel===n?'block':'none')+';text-shadow:none;';var xi=document.createElement('span');xi.textContent='×';xi.title='刪除筆記';xi.style.cssText='position:absolute;inset:0;color:#fff;font:700 14px/18px sans-serif;text-align:center;';x.appendChild(xi);d.appendChild(x);var oe=d.onmouseenter,ol=d.onmouseleave;d.onmouseenter=function(){oe&&oe();x.style.display='block';};d.onmouseleave=function(){ol&&ol();if(sel!==n)x.style.display='none';};}
  var t=document.createElement('div');t.className='t';t.contentEditable='true';t.textContent=n.text;
  t.style.cssText=n.plain?'outline:none;min-width:40px;min-height:1em;white-space:pre;padding:2px 4px;border-radius:4px;':'padding:2px 10px 8px;outline:none;min-height:22px;white-space:pre-wrap;word-break:break-word;';
  t.dataset.ph='輸入筆記…';
  var before=null;
  t.onfocus=function(){before=JSON.stringify(items);lastNote=n;if(n.plain)t.style.boxShadow='0 0 0 1.5px '+n.c;};
  t.oninput=function(){n.text=t.innerText;save();};
  t.onblur=function(){t.style.boxShadow='';if(!n.text.trim()){items=items.filter(function(i){return i!==n;});if(before!==null){undoS.push(before);redoS=[];}before=null;changed();return;}if(before!==null&&before!==JSON.stringify(items)){undoS.push(before);redoS=[];refreshBtns();}before=null;};
  t.onkeydown=function(ev){ev.stopPropagation();if(ev.key==='Escape')t.blur();};
  var dr=null;
  h.onpointerdown=function(ev){dr=[ev.clientX-n.x,ev.clientY-n.y,JSON.stringify(items)];h.setPointerCapture(ev.pointerId);};
  h.onpointermove=function(ev){if(!dr)return;n.x=ev.clientX-dr[0];n.y=ev.clientY-dr[1];d.style.left=n.x+'px';d.style.top=n.y+'px';};
  h.onpointerup=function(){if(dr){undoS.push(dr[2]);redoS=[];save();refreshBtns();}dr=null;};
  d.appendChild(h);d.appendChild(t);if(sel===n){d.style.outline='1.5px dashed #3b82f6';d.style.outlineOffset='5px';}notesLayer.appendChild(d);
 });
}
addEventListener('resize',size);addEventListener('scroll',redraw,true);
/* toolbar in shadow DOM */
var host=document.createElement('div');
host.style.cssText='position:fixed;z-index:2147483647;pointer-events:auto;';
root.appendChild(host);
var sh=host.attachShadow({mode:'open'});
var I={
text:'<path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/>',
pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
hl:'<path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/>',
rect:'<rect x="3" y="5" width="18" height="14" rx="2"/>',
arrow:'<path d="M5 19 19 5"/><path d="M9 5h10v10"/>',
check:'<path d="M4 12.5 9.5 18 20 6"/>',
comment:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',
ellipse:'<ellipse cx="12" cy="12" rx="9.5" ry="7.5"/>',
cover:'<rect x="3" y="5" width="18" height="14" rx="2" fill="currentColor"/>',
blur:'<rect x="3" y="5" width="18" height="14" rx="2" stroke-dasharray="3 3"/><path d="M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
num:'<circle cx="12" cy="12" r="9.5"/><path d="M10.3 9.3 12.6 7.8v8.4"/>',
select:'<path d="M5 3a2 2 0 0 0-2 2"/><path d="M19 3a2 2 0 0 1 2 2"/><path d="M5 21a2 2 0 0 1-2-2"/><path d="M9 3h1"/><path d="M9 21h2"/><path d="M14 3h1"/><path d="M3 9v1"/><path d="M21 9v2"/><path d="M3 14v1"/><path d="m12 12 4 10 1.7-4.3L22 16Z"/>',
cross:'<path d="M6 6l12 12"/><path d="M18 6 6 18"/>',
note:'<path d="M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5Z"/><path d="M15 3v6h6"/><path d="M7 13h6M7 17h9"/>',
eraser:'<path d="M7 20 3.7 16.7a1.5 1.5 0 0 1 0-2.1L13.6 4.7a1.5 1.5 0 0 1 2.1 0l4.6 4.6a1.5 1.5 0 0 1 0 2.1L12 20Z"/><path d="m8.5 9.5 6 6"/><path d="M7 20h14"/>',
undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
redo:'<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>',
trash:'<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
send:'<path d="M14.5 21.7a.5.5 0 0 0 .9 0L22 2.6a.5.5 0 0 0-.6-.6L2.3 8.6a.5.5 0 0 0 0 .9l7.9 3.2a2 2 0 0 1 1.1 1.1z"/><path d="m21.9 2.1-10.9 10.9"/>',
long:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 7v9"/><path d="m9 13 3 3 3-3"/>',
camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3Z"/><circle cx="12" cy="13" r="3"/>',
pointer:'<path d="m4 4 7.07 17 2.51-7.39L21 11.07Z"/>',
close:'<path d="M18 6 6 18M6 6l12 12"/>',
grip:'<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>'
};
var THEMES={
A:{bar:'background:rgba(255,255,255,.82);backdrop-filter:blur(16px) saturate(1.6);-webkit-backdrop-filter:blur(16px) saturate(1.6);border:1px solid rgba(0,0,0,.06);box-shadow:0 10px 30px rgba(31,41,55,.16),0 1px 2px rgba(0,0,0,.06);border-radius:999px;',fg:'#374151',hover:'rgba(0,0,0,.06)',on:'linear-gradient(135deg,#fb923c,#f43f5e)',onFg:'#fff',sep:'rgba(0,0,0,.1)',ring:'#111827'},
B:{bar:'background:#18181b;border:1px solid #27272a;box-shadow:0 12px 32px rgba(0,0,0,.35);border-radius:16px;',fg:'#d4d4d8',hover:'#27272a',on:'#3f3f46',onFg:'#fafafa',sep:'#3f3f46',ring:'#fafafa'},
C:{bar:'background:#fffaf5;border:1px solid #fde4cf;box-shadow:0 10px 30px rgba(244,63,94,.12);border-radius:20px;',fg:'#7c2d12',hover:'#ffedd5',on:'#fed7aa',onFg:'#9a3412',sep:'#fde4cf',ring:'#9a3412'}
};
var themes;
try{var st=localStorage.getItem('yf-draw-theme');if(st&&THEMES[st])THEME=st;}catch(e){}

function css(){return ''+
':host{all:initial}'+
'.bar{display:flex;align-items:center;gap:2px;padding:6px;font:12px/1 -apple-system,"PingFang TC",system-ui,sans-serif;color:'+themes.fg+';user-select:none;'+themes.bar+'}'+
'.b{position:relative;display:grid;place-items:center;width:34px;height:34px;border:0;border-radius:'+(THEME==='A'?'999px':'10px')+';background:transparent;color:inherit;cursor:pointer;padding:0;transition:background .15s,transform .1s}'+
'.b:hover{background:'+themes.hover+'}.b:active{transform:scale(.92)}'+
'.b.on{background:'+themes.on+';color:'+themes.onFg+'}'+
'.b[disabled]{opacity:.35;cursor:default;background:transparent}'+
'.b svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'+
'.b .tip{position:absolute;top:42px;left:50%;transform:translateX(-50%);background:#111827;color:#fff;padding:5px 8px;border-radius:6px;white-space:nowrap;font-size:12px;opacity:0;pointer-events:none;transition:opacity .15s .3s}'+
'.b:hover .tip{opacity:1}'+
'.sep{background:'+themes.sep+';width:1px;height:22px;margin:0 4px}'+
'.sw{width:18px;height:18px;border-radius:50%;border:2px solid rgba(255,255,255,.9);box-shadow:0 0 0 1px rgba(0,0,0,.12);cursor:pointer;margin:0 2px;transition:transform .1s}'+
'.bar.v .sw{margin:5px 2px}'+
'.sw.on{box-shadow:0 0 0 2px '+themes.ring+';transform:scale(1.1)}'+
'.dot{border-radius:50%;background:currentColor}'+
'.grip{width:20px;opacity:.5}.bar.v .grip{width:34px;height:20px}.bar.v .grip svg{transform:rotate(90deg)}'+
'.grip svg{fill:currentColor;stroke:none}'+
'.b.wide{width:auto;padding:0 6px;gap:2px;display:flex;align-items:center}.b .chev{width:12px;height:12px;opacity:.6}'+
'.dd{position:relative}'+
'.menu{display:none;position:absolute;top:42px;left:50%;transform:translateX(-50%);background:#fff;color:#1f2937;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.18);padding:4px;min-width:130px;z-index:2}'+
'.menu.open{display:block}'+
'.b.more::after{content:"";position:absolute;right:4px;bottom:4px;border:3px solid transparent;border-right-color:currentColor;border-bottom-color:currentColor;opacity:.55}.menu .it svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'+
'.it{display:flex;align-items:center;gap:10px;padding:7px 10px;border-radius:8px;cursor:pointer;font-size:13px;white-space:nowrap}.it:hover{background:#f3f4f6}.it.on{background:#ffedd5;color:#9a3412}'+
'.b.wide:hover .tip{opacity:0}'+
'.grp{display:flex;align-items:center;gap:2px}'+
'.bar.v{flex-direction:column}.bar.v .grp{display:grid;grid-template-columns:repeat(2,34px);gap:2px;justify-items:center}.bar.v .grp:first-child{grid-template-columns:34px}.bar.v .grp .dd:has(.wide),.bar.v .grp>:last-child:nth-child(odd){grid-column:span 2}.bar.v .b{width:34px;height:32px}.bar.v .b.wide{width:auto}'+
'.bar.v .sep{height:1px;width:22px;margin:4px 0}'+
'.bar.v .b .tip,.bar.v .menu{top:50%;left:44px;transform:translateY(-50%)}.bar.v .menu{top:0;transform:none}'+
'.bar.d-right .b .tip,.bar.d-right .menu{left:auto;right:44px}'+
'.bar.d-bottom .b .tip,.bar.d-bottom .menu{top:auto;bottom:42px}'+
'.bar.dragging{opacity:.9;box-shadow:0 16px 40px rgba(31,41,55,.28)}'+
'.grip{cursor:grab}.bar.dragging .grip{cursor:grabbing}'+
'.sendbox{min-width:260px;padding:10px}.st{font-weight:600;font-size:13px;margin:0 2px 6px}'+
'.sendbox textarea{all:unset;box-sizing:border-box;display:block;width:100%;min-height:64px;padding:8px 10px;border:1px solid #e5e7eb;border-radius:10px;font:14px/1.5 -apple-system,"PingFang TC",system-ui,sans-serif;color:#1f2937;white-space:pre-wrap}'+
'.sendbox textarea:focus{border-color:#fb923c;box-shadow:0 0 0 3px rgba(251,146,60,.2)}'+
'.sendbox .row{display:flex;align-items:center;justify-content:space-between;margin-top:8px;gap:8px}.hint{font-size:11px;color:#9ca3af}'+
'.go{all:unset;cursor:pointer;padding:6px 14px;border-radius:999px;background:linear-gradient(135deg,#fb923c,#f43f5e);color:#fff;font:600 13px/1.2 -apple-system,"PingFang TC",system-ui,sans-serif}'+
'.b.send{color:#f43f5e}'+
'.moving{opacity:.35}.bar.reordering [data-k]{transition:none}.bar.reordering .tip{display:none}'+
'.sw.custom{position:relative;background:conic-gradient(#ef4444,#eab308,#22c55e,#3b82f6,#a855f7,#ef4444);display:grid;place-items:center}.sw.custom::after{content:"+";color:#fff;font:700 13px/1 sans-serif;text-shadow:0 0 2px rgba(0,0,0,.5)}'+
'.sw.custom.picked{background:var(--c)}'+
'.hdr{font-size:11px;color:#9ca3af;padding:6px 10px 2px}.hr{height:1px;background:#eee;margin:4px 6px}'+
'.cp{width:224px;padding:12px;border-radius:18px;cursor:default}.cpt{font-weight:600;font-size:13px;margin:0 2px 8px}'+
'.sv{position:relative;height:130px;border-radius:12px;cursor:crosshair;touch-action:none}'+
'.svk{position:absolute;width:14px;height:14px;border:2px solid #fff;border-radius:50%;box-shadow:0 0 0 1px rgba(0,0,0,.3),0 2px 4px rgba(0,0,0,.2);transform:translate(-50%,-50%);pointer-events:none}'+
'.hue{position:relative;height:12px;border-radius:999px;margin:14px 6px;background:linear-gradient(to right,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00);cursor:pointer;touch-action:none}'+
'.huek{position:absolute;top:50%;width:18px;height:18px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.2),0 2px 4px rgba(0,0,0,.2);transform:translate(-50%,-50%);pointer-events:none}'+
'.cprow{display:flex;gap:8px;align-items:center}.cpprev{width:30px;height:30px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(0,0,0,.1);flex:none}'+
'.hex{all:unset;flex:1;min-width:0;border:1px solid #e5e7eb;border-radius:999px;padding:6px 12px;font:13px/1.2 ui-monospace,Menlo,monospace;color:#1f2937}.hex:focus{border-color:#fb923c}'+
'.cmt{position:fixed;display:none;width:320px;box-sizing:border-box;padding:14px 14px 12px;background:#2b2b2b;color:#f5f5f5;border-radius:20px;box-shadow:0 16px 40px rgba(0,0,0,.35);font:15px/1.5 -apple-system,"PingFang TC",system-ui,sans-serif;pointer-events:auto;z-index:3}'+
'.cmt.open{display:block}.cmt textarea{all:unset;display:block;width:100%;box-sizing:border-box;min-height:48px;color:#f5f5f5;white-space:pre-wrap;font:15px/1.5 -apple-system,"PingFang TC",system-ui,sans-serif}.cmt textarea::placeholder{color:#8a8a8a}'+
'.crow{display:flex;justify-content:space-between;align-items:center;margin-top:10px}.cx{all:unset;cursor:pointer;padding:7px 14px;border-radius:12px;background:#454545;color:#f5f5f5;font-size:14px}.cx:hover{background:#525252}'+
'.cgo{all:unset;cursor:pointer;display:grid;place-items:center;width:38px;height:38px;border-radius:12px;background:#3a3a3a;color:#8a8a8a;transition:all .15s}.cgo svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}'+
'.cgo.ready{background:linear-gradient(135deg,#fb923c,#f43f5e);color:#fff}'+
'.cpin{position:fixed;display:none;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50% 50% 50% 0;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.3);pointer-events:none}.cpin.show{display:block}'+
'.toast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%) translateY(20px);background:#111827;color:#fff;padding:10px 16px;border-radius:999px;font:14px/1.4 -apple-system,"PingFang TC",system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25);opacity:0;transition:all .25s;pointer-events:none;white-space:nowrap}'+
'.toast.show{opacity:1;transform:translateX(-50%) translateY(0)}'+
'';}
HT(sh).h='<style></style><div class="bar"></div><div class="toast"></div>';
var styleEl=sh.querySelector('style');
function applyTheme(k){THEME=k;themes=THEMES[k];try{if(!applyTheme.sheet)applyTheme.sheet=new CSSStyleSheet();applyTheme.sheet.replaceSync(css());sh.adoptedStyleSheets=[applyTheme.sheet];styleEl.textContent='';}catch(e){styleEl.textContent=css();}try{localStorage.setItem('yf-draw-theme',k);}catch(e){}}
applyTheme(THEME);
var bar=sh.querySelector('.bar'),toastEl=sh.querySelector('.toast');
function svg(n){return '<svg viewBox="0 0 24 24">'+I[n]+'</svg>';}
function grp(){var g=document.createElement('div');g.className='grp';bar.appendChild(g);return g;}
function sep(){var s=document.createElement('div');s.className='sep';bar.appendChild(s);}
function btn(g,icon,tip,fn){var b=document.createElement('button');b.className='b';b.dataset.k=tip;HT(b).h=(icon.indexOf('<')<0?svg(icon):icon)+'<span class="tip">'+tip+'</span>';
 b.onclick=function(ev){ev.stopPropagation();fn(b);};g.appendChild(b);return b;}
var g0=grp();var grip=document.createElement('div');grip.className='b grip';HT(grip).h=svg('grip')+'<span class="tip">拖曳移動，可吸附到畫面上下左右</span>';g0.appendChild(grip);
var tools={},g1=grp(),menus0=[],GROUPS={rect:{cur:'rect',tip:'方框／圓形／遮蔽 (R)',opts:[['rect','方框'],['ellipse','圓形'],['blur','模糊遮蔽'],['cover','實心遮蔽']]},arrow:{cur:'arrow',tip:'箭頭／打勾／打叉／編號 (A)',opts:[['arrow','箭頭'],['check','打勾'],['cross','打叉'],['num','編號圓點']]}},markSt='solid';try{markSt=localStorage.getItem('yf-draw-mark')||'solid';}catch(e){}
(VIA_CLAUDE?[['comment','留言給 Claude (C)']]:[]).concat([['pen','畫筆 (P)'],['hl','螢光筆 (H)'],['rect','方框 (R)'],['arrow','箭頭 (A)'],['text','文字 (T)'],['eraser','橡皮擦 (E)'],['select','選取、移動、縮放、複製 (V)']]).forEach(function(t){
 if(t[0]==='text'){var tw=document.createElement('div');tw.className='dd';tw.dataset.k=t[1];g1.appendChild(tw);var tm=document.createElement('div');tm.className='menu';menus0.push(tm);
  var tb0=btn(tw,'text','文字 (T)／便利貼 (N)',function(){var o=tm.classList.contains('open');closeMenus();setMode('text');if(!o)tm.classList.add('open');});delete tb0.dataset.k;tb0.classList.add('more');tools.text=tb0;
  [['text','文字',function(){setMode('text');}],['note','便利貼',function(){addSticky();}]].forEach(function(o){var it=document.createElement('div');it.className='it';HT(it).h=svg(o[0])+'<span>'+o[1]+'</span>';it.onclick=function(ev){ev.stopPropagation();closeMenus();o[2]();};tm.appendChild(it);});
  tw.appendChild(tm);return;}
 if(GROUPS[t[0]]){var G=GROUPS[t[0]],wrap=document.createElement('div');wrap.className='dd';wrap.dataset.k=t[1];g1.appendChild(wrap);
  var m=document.createElement('div');m.className='menu';G.menu=m;menus0.push(m);
  var b=btn(wrap,t[0],G.tip,function(){var o=m.classList.contains('open');closeMenus();setMode(G.cur);if(!o)m.classList.add('open');});delete b.dataset.k;b.classList.add('more');tools[t[0]]=b;
  G.opts.forEach(function(o){var it=document.createElement('div');it.className='it';it.dataset.v=o[0];HT(it).h=svg(o[0])+'<span>'+o[1]+'</span>';it.onclick=function(ev){ev.stopPropagation();setShape(o[0]);closeMenus();};m.appendChild(it);});
  if(t[0]==='rect'){wrap.appendChild(m);return;}
  var hr=document.createElement('div');hr.className='hr';m.appendChild(hr);var hd=document.createElement('div');hd.className='hdr';hd.textContent='勾叉樣式';m.appendChild(hd);
  var ck='<path d="M7.5 12.4 10.7 15.6 16.5 9" fill="none" stroke-width="2.2"/>';
  [['line','圓潤粗線','<svg viewBox="0 0 24 24"><path d="M4.5 12.5 9.5 17.5 19.5 6.5" stroke-width="2.8"/></svg>'],
   ['solid','實心圓章','<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="currentColor" stroke="none"/><g stroke="#fff">'+ck+'</g></svg>'],
   ['ring','線框圓圈','<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/>'+ck+'</svg>'],
   ['square','圓角方塊','<svg viewBox="0 0 24 24"><rect x="1.5" y="1.5" width="21" height="21" rx="6.5" fill="currentColor" stroke="none"/><g stroke="#fff">'+ck+'</g></svg>']].forEach(function(o){
   var it=document.createElement('div');it.className='it';it.dataset.s=o[0];HT(it).h=o[2]+'<span>'+o[1]+'</span>';it.classList.toggle('on',o[0]===markSt);
   it.onclick=function(ev){ev.stopPropagation();markSt=o[0];try{localStorage.setItem('yf-draw-mark',markSt);}catch(e){}[].forEach.call(m.children,function(c){if(c.dataset.s)c.classList.toggle('on',c.dataset.s===markSt);});if(GROUPS.arrow.cur!=='cross')setShape('check');closeMenus();};m.appendChild(it);});
  wrap.appendChild(m);return;}
 tools[t[0]]=btn(g1,t[0],t[1],function(){setMode(t[0]);});});
function groupOf(v){for(var g in GROUPS)if(GROUPS[g].opts.some(function(o){return o[0]===v;}))return g;}
function setShape(v){var g=groupOf(v),G=GROUPS[g];G.cur=v;HT(tools[g].querySelector('svg')).h=I[v];[].forEach.call(G.menu.children,function(c){if(c.dataset.v)c.classList.toggle('on',c.dataset.v===v);});setMode(v);}
sep();
var g2=grp(),sws=[],menus=menus0;
var DEFPAL=['#ef4444','#facc15','#22c55e','#3b82f6','#1f2937'],curSw=null,penSw=null,hlSw=null,pal=DEFPAL.slice();
try{var sp=JSON.parse(localStorage.getItem('yf-draw-palette5')||'null');if(sp&&sp.length===5)pal=sp;}catch(e){}
var cw=null;
function pick(s){curSw=s;color=pal[s.idx];sws.forEach(function(x){x.classList.toggle('on',x===s);});if(cw)cw.classList.remove('on');}
pal.forEach(function(c,i){
 var s=document.createElement('div');s.className='sw';s.idx=i;s.dataset.k='sw'+i;s.style.background=c;s.title='點選使用・雙擊換顏色';
 s.onclick=function(){pick(s);};
 s.ondblclick=function(ev){ev.stopPropagation();openPicker(s,pal[i]);};
 if(c===color)s.classList.add('on');sws.push(s);g2.appendChild(s);});
var cpWrap=document.createElement('div');cpWrap.className='dd';cpWrap.dataset.k='swcustom';g2.insertBefore(cpWrap,sws[sws.length-1].nextSibling);
cw=document.createElement('div');cw.className='sw custom';cw.title='自訂顏色';cpWrap.appendChild(cw);
var cp=document.createElement('div');cp.className='menu cp';menus.push(cp);cpWrap.appendChild(cp);
HT(cp).h='<div class="cpt"></div><div class="sv"><div class="svk"></div></div><div class="hue"><div class="huek"></div></div><div class="cprow"><div class="cpprev"></div><input class="hex" maxlength="7" spellcheck="false"></div>';
var cpH=260,cpS=.6,cpV=.95,cpTarget=null,customHex=null;
var svEl=cp.querySelector('.sv'),svK=cp.querySelector('.svk'),hueEl=cp.querySelector('.hue'),hueK=cp.querySelector('.huek'),prevEl=cp.querySelector('.cpprev'),hexEl=cp.querySelector('.hex');
function hsv2hex(h,s_,v){var f=function(n){var k=(n+h/60)%6;return v-v*s_*Math.max(Math.min(k,4-k,1),0);};return '#'+[f(5),f(3),f(1)].map(function(x){return ('0'+Math.round(x*255).toString(16)).slice(-2);}).join('');}
function hex2hsv(hex){var m=/^#?([0-9a-f]{6})$/i.exec(hex);if(!m)return null;var n=parseInt(m[1],16),r=(n>>16)/255,g=((n>>8)&255)/255,b2=(n&255)/255,mx=Math.max(r,g,b2),mn=Math.min(r,g,b2),d=mx-mn,h=0;
 if(d){h=mx===r?((g-b2)/d)%6:mx===g?(b2-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360;}return [h,mx?d/mx:0,mx];}
function cpRender(){var hex=hsv2hex(cpH,cpS,cpV);svEl.style.background='linear-gradient(to top,#000,rgba(0,0,0,0)),linear-gradient(to right,#fff,hsl('+cpH+',100%,50%))';
 svK.style.left=(cpS*100)+'%';svK.style.top=((1-cpV)*100)+'%';svK.style.background=hex;hueK.style.left=(cpH/360*100)+'%';hueK.style.background='hsl('+cpH+',100%,50%)';prevEl.style.background=hex;if(cp.ownerDocument&&sh.activeElement!==hexEl)hexEl.value=hex;return hex;}
function cpApply(){var hex=cpRender();
 if(cpTarget){pal[cpTarget.idx]=hex;cpTarget.style.background=hex;pick(cpTarget);try{localStorage.setItem('yf-draw-palette5',JSON.stringify(pal));}catch(e){}}
 else{customHex=hex;color=hex;curSw=null;cw.style.setProperty('--c',hex);cw.classList.add('picked');sws.forEach(function(x){x.classList.remove('on');});cw.classList.add('on');}}
function openPicker(target,hex){closeMenus();cpTarget=target;var v=hex2hsv(hex||'#8b5cf6');if(v){cpH=v[0];cpS=v[1];cpV=v[2];}
 cp.querySelector('.cpt').textContent=target?'調整這個色票':'自訂顏色';cpRender();cp.classList.add('open');}
function dragOn(el,fn){el.addEventListener('pointerdown',function(e){e.stopPropagation();el.setPointerCapture(e.pointerId);fn(e);var mv=function(ev){fn(ev);},up=function(){el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',up);};el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up);});}
dragOn(svEl,function(e){var r=svEl.getBoundingClientRect();cpS=clamp((e.clientX-r.left)/r.width,0,1);cpV=1-clamp((e.clientY-r.top)/r.height,0,1);cpApply();});
dragOn(hueEl,function(e){var r=hueEl.getBoundingClientRect();cpH=clamp((e.clientX-r.left)/r.width,0,1)*359.9;cpApply();});
hexEl.addEventListener('keydown',function(e){e.stopPropagation();if(e.key==='Enter')hexEl.blur();});
hexEl.addEventListener('input',function(){var v=hex2hsv(hexEl.value.trim());if(v){cpH=v[0];cpS=v[1];cpV=v[2];cpApply();}});
cp.addEventListener('click',function(e){e.stopPropagation();});
cw.addEventListener('click',function(e){e.stopPropagation();if(cp.classList.contains('open')&&!cpTarget){closeMenus();return;}
 if(customHex&&!cw.classList.contains('on')){color=customHex;curSw=null;sws.forEach(function(x){x.classList.remove('on');});cw.classList.add('on');}openPicker(null,customHex||color);});
function line(w,d,len){return '<svg viewBox="0 0 '+len+' 16" style="width:'+len+'px;height:16px;fill:none;stroke:currentColor;stroke-linecap:round;stroke-width:'+w+';stroke-dasharray:'+(d==='dash'?(w*3)+' '+(w*2):d==='dot'?'0.01 '+(w*2):'none')+'"><path d="M'+(w/2+1)+' 8H'+(len-w/2-1)+'"/></svg>';}

function dropdown(g,tip,opts,get,set){
 var wrap=document.createElement('div');wrap.className='dd';wrap.dataset.k=tip;
 var b=btn(wrap,'<span class="cur"></span><svg class="chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',tip,function(){var o=m.classList.contains('open');closeMenus();if(!o)m.classList.add('open');});
 b.classList.add('wide');delete b.dataset.k;
 var m=document.createElement('div');m.className='menu';menus.push(m);
 function paint(){HT(b.querySelector('.cur')).h=opts.filter(function(o){return o.v===get();})[0].icon;
  Array.prototype.forEach.call(m.querySelectorAll('.it:not(.reset)'),function(c,i){c.classList.toggle('on',opts[i].v===get());});}
 opts.forEach(function(o){var it=document.createElement('div');it.className='it';HT(it).h=o.icon+'<span>'+o.label+'</span>';
  it.onclick=function(ev){ev.stopPropagation();set(o.v);paint();closeMenus();};m.appendChild(it);});
 wrap.appendChild(m);g.appendChild(wrap);paint();
}
function closeMenus(){menus.forEach(function(m){m.classList.remove('open');});}
(function(){var wrap=document.createElement('div');wrap.className='dd';wrap.dataset.k='線條';
 var b=btn(wrap,'<span class="cur"></span><svg class="chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>','線條粗細與樣式',function(){var o=m.classList.contains('open');closeMenus();if(!o)m.classList.add('open');});
 b.classList.add('wide');delete b.dataset.k;
 var m=document.createElement('div');m.className='menu';menus.push(m);
 var W=[[2,'細'],[4,'中'],[8,'粗'],[14,'特粗']],DS=[['solid','實線'],['dash','虛線'],['dot','點線']],its=[];
 function hdr(t){var h=document.createElement('div');h.className='hdr';h.textContent=t;m.appendChild(h);}
 function paint(){HT(b.querySelector('.cur')).h=line(Math.min(width,8),dash,30);its.forEach(function(x){x.el.classList.toggle('on',x.get()===x.v);});}
 function item(icon,label,get,set,v){var it=document.createElement('div');it.className='it';HT(it).h=icon+'<span>'+label+'</span>';it.onclick=function(ev){ev.stopPropagation();set(v);paint();};m.appendChild(it);its.push({el:it,get:get,v:v});}
 hdr('粗細');W.forEach(function(w){item(line(w[0],'solid',30),w[1]+' '+w[0]+'px',function(){return width;},function(v){width=v;},w[0]);});
 var hr=document.createElement('div');hr.className='hr';m.appendChild(hr);
 hdr('樣式');DS.forEach(function(d){item(line(3,d[0],30),d[1],function(){return dash;},function(v){dash=v;},d[0]);});
 wrap.appendChild(m);g2.appendChild(wrap);paint();})();
function bgIcon(v){return '<span style="display:inline-grid;place-items:center;width:30px;height:20px;border-radius:5px;font:700 13px/1 sans-serif;'+(v==='none'?'border:1.5px dashed currentColor;opacity:.7':v==='soft'?'background:#fde68a;color:#78350f':'background:#fef9c3;color:#78350f;border-left:4px solid #eab308;box-shadow:0 1px 4px rgba(0,0,0,.25)')+'">字</span>';}
(function(){var wrap=document.createElement('div');wrap.className='dd';wrap.dataset.k='文字底色';
 var b=btn(wrap,'<span class="cur"></span><svg class="chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>','文字大小與底色',function(){var o=m.classList.contains('open');closeMenus();if(!o)m.classList.add('open');});
 b.classList.add('wide');delete b.dataset.k;
 var m=document.createElement('div');m.className='menu';menus.push(m);var its=[];
 function hdr(t){var h=document.createElement('div');h.className='hdr';h.textContent=t;m.appendChild(h);}
 function paint(){HT(b.querySelector('.cur')).h=bgIcon(tbg);its.forEach(function(x){x.el.classList.toggle('on',x.get()===x.v);});}
 function live(fn){var ae=document.activeElement,n=lastNote;if(n&&items.indexOf(n)>=0&&ae&&notesLayer.contains(ae)){snap();fn(n);changed();}}
 function item(icon,label,get,set,v){var it=document.createElement('div');it.className='it';HT(it).h=icon+'<span>'+label+'</span>';it.onpointerdown=function(ev){ev.preventDefault();};it.onclick=function(ev){ev.stopPropagation();set(v);paint();closeMenus();setMode('text');};m.appendChild(it);its.push({el:it,get:get,v:v});}
 hdr('大小');[[16,'小'],[22,'中'],[32,'大'],[48,'特大']].forEach(function(f){item('<span style="display:inline-grid;place-items:center;width:30px;height:22px;font:700 '+Math.round(9+f[0]/4)+'px/1 sans-serif">字</span>',f[1]+' '+f[0]+'px',function(){return fsize;},function(v){fsize=v;live(function(n){if(n.plain)n.size=v;});},f[0]);});
 var hr=document.createElement('div');hr.className='hr';m.appendChild(hr);
 hdr('底色');[['none','無底色'],['soft','淡色底']].forEach(function(a){item(bgIcon(a[0]),a[1],function(){return tbg;},function(v){tbg=v;live(function(n){if(n.plain)n.bg=v;});},a[0]);});
 wrap.appendChild(m);g2.appendChild(wrap);paint();})();
sep();
var g3=grp();
var ub=btn(g3,'undo','返回 ('+KZ+')',undo);
var rb=btn(g3,'redo','下一步 ('+KSZ+')',redo);
var cb=btn(g3,'trash','全部清除',function(){if(!items.length)return;snap();items=[];changed();toast('已清除，按返回可以復原');});
sep();
var g4=grp();
var sendWrap=document.createElement('div');sendWrap.className='dd';sendWrap.dataset.k='send';g4.appendChild(sendWrap);
var sb=btn(sendWrap,'send','放進 Claude 對話框 (Enter)',function(){closeMenus();doSend('');});sb.classList.add('send');delete sb.dataset.k;
var sendBox=document.createElement('div');sendBox.className='menu sendbox';menus.push(sendBox);
HT(sendBox).h='<div class="st">傳給 Claude</div><textarea placeholder="想說什麼？（可以空白）"></textarea><div class="row"><span class="hint">Enter 送出・Shift+Enter 換行</span><button class="go">送出</button></div>';
sendWrap.appendChild(sendBox);var ta=sendBox.querySelector('textarea');
sendBox.addEventListener('click',function(ev){ev.stopPropagation();});
ta.addEventListener('keydown',function(ev){ev.stopPropagation();if(ev.key==='Enter'&&!ev.shiftKey&&!ev.isComposing){ev.preventDefault();doSend();}if(ev.key==='Escape')closeMenus();});
sendBox.querySelector('.go').onclick=doSend;
function doSend(msg){var o={id:Date.now(),url:location.href,title:document.title,message:msg||'',notes:window.__yfDrawNotes(),marks:items.filter(function(i){return !i.note;}).length};
 window.__yfDrawOutbox=o;closeMenus();toast('傳送中…');
 var t0=Date.now();(function wait(){if(window.__yfDrawOutbox!==o)return;if(o.taken){toast('✓ 已放進 Claude 對話框，打字後按 Enter 送出');return;}
  if(Date.now()-t0>8000){window.__yfDrawOutbox=null;toast('沒有連到 Claude，請改用📷截圖貼上');return;}setTimeout(wait,300);})();}
var camW=document.createElement('div');camW.className='dd';camW.dataset.k='截圖並複製 (S)';g4.appendChild(camW);var camM=document.createElement('div');camM.className='menu';menus.push(camM);
var camB=btn(camW,'camera','截圖 (S)／長截圖 (L)',function(){if(LS){longShot();return;}var o=camM.classList.contains('open');closeMenus();if(!o)camM.classList.add('open');});delete camB.dataset.k;camB.classList.add('more');
[['camera','目前畫面 (S)',function(){shot();}],['long','長截圖 (L)',function(){longShot();}]].forEach(function(o){var it=document.createElement('div');it.className='it';HT(it).h=svg(o[0])+'<span>'+o[1]+'</span>';it.onclick=function(ev){ev.stopPropagation();closeMenus();o[2]();};camM.appendChild(it);});camW.appendChild(camM);
if(VIA_CLAUDE)camW.remove();else sendWrap.remove();
var pb=btn(g4,'pointer','操作網頁 (D)',toggle);
dropdown(g4,'主題色',[['A','白色'],['B','深色'],['C','暖白']].map(function(a){var t=THEMES[a[0]];return{v:a[0],label:a[1],icon:'<span style="display:inline-block;width:26px;height:18px;border-radius:9px;'+t.bar.replace(/box-shadow:[^;]*;|backdrop-filter:[^;]*;|-webkit-backdrop-filter:[^;]*;|border-radius:[^;]*;/g,'')+'box-shadow:inset 0 0 0 1px rgba(0,0,0,.15);position:relative"><span style="position:absolute;right:3px;top:3px;width:12px;height:12px;border-radius:50%;background:'+t.on+'"></span></span>'};}),function(){return THEME;},function(v){applyTheme(v);});
(function(){var m=bar.querySelector('[data-k=主題色] .menu');var tb=m.parentNode.querySelector('.b');tb.classList.remove('wide');HT(tb).h='<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/></svg><span class="cur" style="display:none"></span><span class="tip">更多：主題色、恢復預設</span>';var hd=document.createElement('div');hd.className='hdr';hd.textContent='主題色';m.insertBefore(hd,m.firstChild);var it=document.createElement('div');it.className='it reset';HT(it).h='<span style="width:26px;text-align:center">↺</span><span>恢復預設顏色</span>';
 it.onclick=function(ev){ev.stopPropagation();try{localStorage.removeItem('yf-draw-palette5');}catch(e){}pal=DEFPAL.slice();sws.forEach(function(x,i){x.style.background=pal[i];});pick(sws[mode==='hl'?1:0]);closeMenus();toast('已恢復預設顏色');};
 var it2=document.createElement('div');it2.className='it reset';HT(it2).h='<span style="width:26px;text-align:center">↺</span><span>恢復預設按鈕排列</span>';
 it2.onclick=function(ev){ev.stopPropagation();try{localStorage.removeItem(ORDKEY);}catch(e){}
  defaultOrder.forEach(function(keys,gi){var g=bar.querySelectorAll('.grp')[gi];keys.forEach(function(k){var el=[].filter.call(bar.querySelectorAll('[data-k]'),function(x){return x.dataset.k===k&&x.parentNode.classList.contains('grp');})[0];if(el)g.appendChild(el);});});
  closeMenus();place();toast('已恢復預設排列');};
 var hr=document.createElement('div');hr.style.cssText='height:1px;background:#eee;margin:4px 6px';m.appendChild(hr);m.appendChild(it);m.appendChild(it2);})();
btn(g4,'close','關閉 (Esc)',function(){close();});
/* reorder items by dragging */
var ORDKEY='yf-draw-order3';
function saveOrder(){var o=[].map.call(bar.querySelectorAll('.grp'),function(g){return [].filter.call(g.children,function(c){return c.dataset.k;}).map(function(c){return c.dataset.k;});});try{localStorage.setItem(ORDKEY,JSON.stringify(o));}catch(e){}}
function loadOrder(){try{var o=JSON.parse(localStorage.getItem(ORDKEY)||'null');if(!o)return;var gs=bar.querySelectorAll('.grp');
 o.forEach(function(keys,i){var g=gs[i];if(!g)return;keys.forEach(function(k){var el=[].filter.call(bar.querySelectorAll('[data-k]'),function(x){return x.dataset.k===k&&x.parentNode.classList.contains('grp');})[0];if(el)g.appendChild(el);});});}catch(e){}}
var rd=null,suppress=false;
bar.addEventListener('pointerdown',function(e){var path=e.composedPath(),it=null;
 for(var i=0;i<path.length;i++){var n=path[i];if(n===bar)break;if(n.classList&&n.classList.contains('menu'))return;if(n.dataset&&n.dataset.k&&n.parentNode&&n.parentNode.classList&&n.parentNode.classList.contains('grp')){it=n;break;}}
 if(!it)return;rd={el:it,x:e.clientX,y:e.clientY,on:false,id:e.pointerId};},true);
bar.addEventListener('pointermove',function(e){if(!rd)return;
 if(!rd.on){if(Math.hypot(e.clientX-rd.x,e.clientY-rd.y)<6)return;rd.on=true;closeMenus();rd.el.classList.add('moving');bar.classList.add('reordering');try{rd.el.setPointerCapture(rd.id);}catch(err){}}
 var over=sh.elementFromPoint(e.clientX,e.clientY),t=over;
 while(t&&t!==bar&&!(t.dataset&&t.dataset.k&&t.parentNode.classList&&t.parentNode.classList.contains('grp'))&&!(t.classList&&t.classList.contains('grp')))t=t.parentNode;
 if(!t||t===bar||t===rd.el)return;
 if(t.classList.contains('grp')){if(t.querySelector('.grip'))return;t.appendChild(rd.el);return;}
 var r=t.getBoundingClientRect(),v=bar.classList.contains('v');
 var before=v?(e.clientY<r.top+r.height/2-(Math.abs(e.clientY-(r.top+r.height/2))<r.height/4?0:0)&&!(Math.abs(e.clientY-(r.top+r.height/2))<r.height/4&&e.clientX>r.left+r.width/2)):(e.clientX<r.left+r.width/2);
 t.parentNode.insertBefore(rd.el,before?t:t.nextSibling);});
function endReorder(){if(!rd)return;if(rd.on){rd.el.classList.remove('moving');bar.classList.remove('reordering');suppress=true;setTimeout(function(){suppress=false;},0);saveOrder();place();}rd=null;}
bar.addEventListener('pointerup',endReorder);bar.addEventListener('pointercancel',endReorder);
bar.addEventListener('click',function(e){if(suppress){e.stopPropagation();e.preventDefault();}},true);
/* click-to-comment popover */
var cmt=document.createElement('div');cmt.className='cmt';
HT(cmt).h='<textarea rows="2" placeholder="在這個位置留言…"></textarea><div class="crow"><button class="cx">取消</button><button class="cgo" title="'+(VIA_CLAUDE?'貼上並送給 Claude':'貼在頁面上')+'"><svg viewBox="0 0 24 24"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg></button></div>';
sh.appendChild(cmt);var cta=cmt.querySelector('textarea'),cgo=cmt.querySelector('.cgo'),cAt=null;
function openComment(cx,cy,p){cAt=p;cmt.classList.add('open');var w=320,h=120;
 cmt.style.left=Math.max(8,Math.min(innerWidth-w-8,cx-20))+'px';cmt.style.top=(cy+14+h>innerHeight?Math.max(8,cy-h-14):cy+14)+'px';
 cta.value='';cgo.classList.remove('ready');cta.focus();setTimeout(function(){cta.focus();},0);showPin(cx,cy);}
var pin=document.createElement('div');pin.className='cpin';sh.appendChild(pin);
function showPin(cx,cy){pin.style.left=cx+'px';pin.style.top=cy+'px';pin.style.background=color;pin.classList.add('show');}
function closeComment(){cmt.classList.remove('open');pin.classList.remove('show');cAt=null;}
function submitComment(){var t=cta.value.trim();if(!t||!cAt){closeComment();return;}
 var plain=tbg!=='card';addNote([cAt[0],cAt[1]+(plain?12:0)],t);closeComment();if(VIA_CLAUDE)doSend(t);else toast('已貼在頁面上');}
cta.addEventListener('input',function(){cgo.classList.toggle('ready',!!cta.value.trim());});
cta.addEventListener('keydown',function(e){e.stopPropagation();if(e.key==='Escape')closeComment();if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();submitComment();}});
cmt.querySelector('.cx').onclick=function(e){e.stopPropagation();closeComment();};cgo.onclick=function(e){e.stopPropagation();submitComment();};
cmt.addEventListener('pointerdown',function(e){e.stopPropagation();});
function refreshBtns(){ub.disabled=!undoS.length;rb.disabled=!redoS.length;cb.disabled=!items.length;}
function setMode(m){if((mode==='hl')!==(m==='hl')){if(m==='hl'){penSw=curSw||(color===pal[0]?sws[0]:null);pick(hlSw||sws[1]);}else{hlSw=curSw;if(penSw)pick(penSw);}}mode=m;for(var k in tools)tools[k].classList.toggle('on',k===m||groupOf(m)===k);
 if(m!=='select'&&sel){var wn=sel.note;sel=null;if(wn)renderNotes();redraw();}
 cv.style.cursor=m==='select'?'default':m==='comment'?'pointer':m==='text'?'text':m==='eraser'?'cell':'crosshair';if(!active)toggle();}
function toggle(){active=!active;cv.style.pointerEvents=active?'auto':'none';pb.classList.toggle('on',!active);
 if(!active){for(var k in tools)tools[k].classList.remove('on');toast('現在可以操作網頁，按 D 或任一工具繼續畫');}else setMode(mode);}
var tt;function toast(m,ms){toastEl.textContent=m;toastEl.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toastEl.classList.remove('show');},ms||2200);}
/* one-click screenshot -> clipboard */
function shot(){
 if(!navigator.mediaDevices||!navigator.mediaDevices.getDisplayMedia||!window.ClipboardItem){toast('這個瀏覽器不支援，請用 '+KSHOT);return;}
 var blobP=navigator.mediaDevices.getDisplayMedia({video:{displaySurface:'browser'},audio:false,preferCurrentTab:true,selfBrowserSurface:'include'}).then(function(stream){
  host.style.visibility='hidden';
  var v=document.createElement('video');v.muted=true;v.srcObject=stream;
  return v.play().then(function(){return new Promise(function(r){setTimeout(r,350);});}).then(function(){
   var c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);
   stream.getTracks().forEach(function(t){t.stop();});host.style.visibility='';
   return new Promise(function(r){c.toBlob(r,'image/png');});
  });
 });
 navigator.clipboard.write([new ClipboardItem({'image/png':blobP})]).then(function(){toast('✓ 截圖已複製，到對話框按 '+KV+' 貼上');},function(){host.style.visibility='';toast('沒有截到，可以改用 '+KSHOT);});
}
/* long screenshot: mark start, user scrolls to the end, then stitch */
var LS=null;
function lsEnd(){if(!LS)return;try{LS.stream.getTracks().forEach(function(t){t.stop();});}catch(e){}LS=null;camB.classList.remove('on');host.style.visibility='';}
function fixedEdge(atTop){var vh=innerHeight,m=0;[0.1,0.5,0.9].forEach(function(f){var els=document.elementsFromPoint(innerWidth*f,atTop?2:vh-3)||[];els.forEach(function(el){for(var n=el;n&&n.nodeType===1;n=n.parentElement){if(root.contains(n)||n===root)return;var p=getComputedStyle(n).position;if(p==='fixed'||p==='sticky'){var r=n.getBoundingClientRect();if(r.height<vh*0.4&&r.width>innerWidth*0.5){if(atTop&&r.top<=1)m=Math.max(m,r.bottom);if(!atTop&&r.bottom>=vh-1)m=Math.max(m,vh-r.top);}return;}}});});return Math.max(0,Math.round(m));}
function frameWait(v){return new Promise(function(r){setTimeout(function(){var done=false,f=function(){if(!done){done=true;setTimeout(r,90);}};if(v.requestVideoFrameCallback)v.requestVideoFrameCallback(f);setTimeout(f,350);},260);});}
function stitch(L,y1){var v=L.v,vh=innerHeight,top=Math.min(L.y0,y1),bottom=Math.max(L.y0,y1)+vh,sc=v.videoWidth/innerWidth,W=v.videoWidth,cut=false;
 if((bottom-top)*sc>16000){bottom=top+Math.floor(16000/sc);cut=true;}
 var c=document.createElement('canvas');c.width=W;c.height=Math.round((bottom-top)*sc);var g=c.getContext('2d'),tf=0,bf=0,first=true,n=0,lastY=-1;
 function go(to){window.scrollTo({left:scrollX,top:to,behavior:'instant'});}
 function step(y){go(y);return frameWait(v).then(function(){var ay=Math.round(scrollY);if(first){tf=fixedEdge(true);bf=fixedEdge(false);if(tf+bf>vh*0.6){tf=0;bf=0;}}
   var last=ay+vh>=bottom-1||ay<=lastY||++n>40,sT=first?0:tf,sB=last?vh:vh-bf;
   g.drawImage(v,0,sT*sc,W,(sB-sT)*sc,0,(ay+sT-top)*sc,W,(sB-sT)*sc);first=false;lastY=ay;
   if(last){if(ay+vh<bottom-1){var c2=document.createElement('canvas');c2.width=W;c2.height=Math.round((ay+vh-top)*sc);c2.getContext('2d').drawImage(c,0,0);c=c2;}return;}
   return step(ay+sB-tf);});}
 return step(top).then(function(){go(y1);lsEnd();return new Promise(function(r){c.toBlob(r,'image/png');});}).then(function(b){L.cut=cut;return b;});}
function longShot(){closeMenus();
 if(!navigator.mediaDevices||!navigator.mediaDevices.getDisplayMedia||!window.ClipboardItem){toast('這個瀏覽器不支援，請用 '+KSHOT);return;}
 if(!LS){navigator.mediaDevices.getDisplayMedia({video:{displaySurface:'browser'},audio:false,preferCurrentTab:true,selfBrowserSurface:'include'}).then(function(stream){
   var v=document.createElement('video');v.muted=true;v.srcObject=stream;LS={stream:stream,v:v,y0:scrollY};camB.classList.add('on');
   stream.getVideoTracks()[0].addEventListener('ended',function(){if(LS&&!LS.busy)lsEnd();});
   toast('已記住起點。捲到要截的結尾，再按一次相機或 L',8000);v.play();},function(){toast('沒有取得畫面，長截圖已取消');});return;}
 if(LS.busy)return;var L=LS;L.busy=true;host.style.visibility='hidden';
 navigator.clipboard.write([new ClipboardItem({'image/png':stitch(L,scrollY)})]).then(function(){toast(L.cut?'✓ 已複製，但太長了，只截到前面一段':'✓ 長截圖已複製，到對話框按 '+KV+' 貼上',3500);},function(){lsEnd();toast('沒有截到，可以改用 '+KSHOT);});}
/* drag toolbar */
var DOCKKEY='yf-draw-dock',dockSide='top',dockPos=0.5,M=12;
try{var dk=JSON.parse(localStorage.getItem(DOCKKEY)||'null');if(dk&&dk.side){dockSide=dk.side;dockPos=dk.pos;}}catch(e){}
function orient(side){bar.classList.toggle('v',side==='left'||side==='right');['top','bottom','left','right'].forEach(function(x){bar.classList.toggle('d-'+x,x===side);});}
function nearest(x,y){var d={top:y,bottom:innerHeight-y,left:x,right:innerWidth-x};return Object.keys(d).sort(function(a,b){return d[a]-d[b];})[0];}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function place(){orient(dockSide);
 var w=host.offsetWidth,h=host.offsetHeight;
 if(dockSide==='top'||dockSide==='bottom'){host.style.left=clamp(dockPos*innerWidth-w/2,M,innerWidth-w-M)+'px';host.style.top=(dockSide==='top'?M+2:innerHeight-h-M-2)+'px';}
 else{host.style.top=clamp(dockPos*innerHeight-h/2,M,innerHeight-h-M)+'px';host.style.left=(dockSide==='left'?M+2:innerWidth-w-M-2)+'px';}}
var drag=null;
grip.addEventListener('pointerdown',function(e){closeMenus();var r=host.getBoundingClientRect();drag=[e.clientX-r.left,e.clientY-r.top];bar.classList.add('dragging');grip.setPointerCapture(e.pointerId);});
grip.addEventListener('pointermove',function(e){if(!drag)return;
 var side=nearest(e.clientX,e.clientY),wasV=bar.classList.contains('v');orient(side);
 if(bar.classList.contains('v')!==wasV)drag=[17,17];
 host.style.left=(e.clientX-drag[0])+'px';host.style.top=(e.clientY-drag[1])+'px';});
grip.addEventListener('pointerup',function(e){if(!drag)return;drag=null;bar.classList.remove('dragging');
 dockSide=nearest(e.clientX,e.clientY);var r=host.getBoundingClientRect();
 dockPos=(dockSide==='top'||dockSide==='bottom')?(r.left+r.width/2)/innerWidth:(r.top+r.height/2)/innerHeight;
 place();try{localStorage.setItem(DOCKKEY,JSON.stringify({side:dockSide,pos:dockPos}));}catch(err){}});
addEventListener('resize',place);
function key(e){
 var t=(e.composedPath&&e.composedPath()[0])||e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;
 var k=e.key.toLowerCase(),mod=e.metaKey||e.ctrlKey;
 if(k==='escape'){close();}
 else if(mod&&k==='z'){e.preventDefault();e.shiftKey?redo():undo();}
 else if(mod&&k==='y'){e.preventDefault();redo();}
 else if(mod&&k==='c'&&sel){e.preventDefault();copySel();}
 else if(mod&&k==='v'&&clip){e.preventDefault();pasteClip();}
 else if(mod&&k==='d'&&sel){e.preventDefault();dupSel();}
 else if(mod)return;
 else if((k==='delete'||k==='backspace')&&sel){snap();items=items.filter(function(i){return i!==sel;});sel=null;changed();}
 else if(k==='n'){e.preventDefault();addSticky();}
 else if(k==='d')toggle();
 else if(k==='s'){VIA_CLAUDE?sb.click():shot();}
 else if(k==='l'&&!VIA_CLAUDE){longShot();}
 else if(k==='enter'&&VIA_CLAUDE){sb.click();}
 else{var m={p:'pen',h:'hl',r:GROUPS.rect.cur,a:GROUPS.arrow.cur,t:'text',e:'eraser',v:'select',c:VIA_CLAUDE?'comment':0}[k];if(m)setMode(m);else return;}
 e.stopPropagation();
}
addEventListener('keydown',key,true);
function close(){lsEnd();removeEventListener('keydown',key,true);removeEventListener('resize',size);removeEventListener('resize',place);removeEventListener('scroll',redraw,true);root.remove();delete window.__yfDrawNotes;}
root.__close=close;
document.documentElement.appendChild(root);
var defaultOrder=[].map.call(bar.querySelectorAll('.grp'),function(g){return [].filter.call(g.children,function(c){return c.dataset.k;}).map(function(c){return c.dataset.k;});});
loadOrder();size();renderNotes();setMode(VIA_CLAUDE?'comment':'pen');refreshBtns();place();
})();
