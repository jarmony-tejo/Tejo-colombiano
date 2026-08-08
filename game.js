const canvas=document.getElementById("board"),ctx=canvas.getContext("2d");
const scoreEl=document.getElementById("score"),roundEl=document.getElementById("round"),msg=document.getElementById("message"),power=document.getElementById("power"),throwBtn=document.getElementById("throwBtn"),resetBtn=document.getElementById("resetBtn");
const W=900,H=520,DPR=Math.min(window.devicePixelRatio||1,2);
canvas.width=W*DPR;canvas.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0);
let score=0,round=1,moving=false,aimX=450,aimY=300,tejo={x:450,y:465,r:18};

function board(){
ctx.clearRect(0,0,W,H);ctx.fillStyle="#b97843";ctx.fillRect(0,0,W,H);
for(let i=0;i<120;i++){ctx.fillStyle="rgba(70,35,15,.07)";ctx.beginPath();ctx.arc((i*137)%W,(i*83)%H,(i%4)+1,0,Math.PI*2);ctx.fill();}
ctx.fillStyle="#e0b16c";ctx.fillRect(155,38,590,444);ctx.strokeStyle="#8d592e";ctx.lineWidth=7;ctx.strokeRect(155,38,590,444);
ctx.beginPath();ctx.arc(450,145,82,0,Math.PI*2);ctx.fillStyle="#666";ctx.fill();
ctx.beginPath();ctx.arc(450,145,61,0,Math.PI*2);ctx.fillStyle="#bdbdbd";ctx.fill();
ctx.beginPath();ctx.arc(450,145,23,0,Math.PI*2);ctx.fillStyle="#272727";ctx.fill();
[[380,108],[508,108],[380,176],[508,176]].forEach(([x,y])=>{ctx.fillStyle="#ffd92e";ctx.fillRect(x,y,14,9);});
if(!moving){ctx.strokeStyle="rgba(255,255,255,.38)";ctx.lineWidth=3;ctx.setLineDash([9,9]);ctx.beginPath();ctx.moveTo(tejo.x,tejo.y);ctx.lineTo(aimX,aimY);ctx.stroke();ctx.setLineDash([]);}
ctx.beginPath();ctx.arc(tejo.x,tejo.y,tejo.r,0,Math.PI*2);ctx.fillStyle="#202020";ctx.fill();ctx.strokeStyle="#ddd";ctx.lineWidth=3;ctx.stroke();
ctx.beginPath();ctx.arc(tejo.x,tejo.y,7,0,Math.PI*2);ctx.fillStyle="#888";ctx.fill();
}
function pointFromEvent(e){const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}}
canvas.addEventListener("pointerdown",e=>{if(moving)return;const p=pointFromEvent(e);aimX=Math.max(180,Math.min(720,p.x));aimY=Math.max(65,Math.min(440,p.y));board()});
function vibrate(ms){if(navigator.vibrate)navigator.vibrate(ms)}
function throwTejo(){
if(moving)return;moving=true;throwBtn.disabled=true;vibrate(20);
const p=Number(power.value)/100,dx=aimX-tejo.x,dy=aimY-tejo.y,targetX=tejo.x+dx*(.35+.65*p),targetY=tejo.y+dy*(.35+.65*p),sx=tejo.x,sy=tejo.y,start=performance.now(),dur=700;
function anim(t){const k=Math.min(1,(t-start)/dur),e=1-Math.pow(1-k,3);tejo.x=sx+(targetX-sx)*e;tejo.y=sy+(targetY-sy)*e;board();if(k<1)requestAnimationFrame(anim);else finishThrow()}requestAnimationFrame(anim)}
function finishThrow(){
const d=Math.hypot(tejo.x-450,tejo.y-145);let pts=0;if(d<25)pts=6;else if(d<62)pts=3;else if(d<100)pts=1;
score+=pts;scoreEl.textContent=score;if(pts){msg.textContent=`¡Excelente! +${pts} punto${pts>1?"s":""}.`;vibrate(80)}else msg.textContent="Esta vez no sumaste puntos.";
if(round>=5){roundEl.textContent="5";msg.textContent+=` Partida terminada: ${score} puntos.`;return}
round++;roundEl.textContent=round;tejo={x:450,y:465,r:18};moving=false;throwBtn.disabled=false;board()}
throwBtn.addEventListener("click",throwTejo);
resetBtn.addEventListener("click",()=>{score=0;round=1;moving=false;throwBtn.disabled=false;scoreEl.textContent="0";roundEl.textContent="1";msg.textContent="Toca la cancha para apuntar y ajusta la potencia.";tejo={x:450,y:465,r:18};aimX=450;aimY=300;board()});
board();