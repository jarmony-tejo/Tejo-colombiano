const canvas=document.getElementById("board"),ctx=canvas.getContext("2d");
const scoreEl=document.getElementById("score"),roundEl=document.getElementById("round"),turnEl=document.getElementById("turn"),msg=document.getElementById("message");
const power=document.getElementById("power"),throwBtn=document.getElementById("throwBtn"),resetBtn=document.getElementById("resetBtn");

let W=900,H=520,scale=1,score=0,round=1,aimX=450,aimY=220,tejo={x:450,y:465,r:18,active:true},moving=false;

function resize(){const cssW=Math.min(window.innerWidth-28,900);canvas.width=cssW*devicePixelRatio;canvas.height=cssW*(H/W)*devicePixelRatio;W=cssW;scale=canvas.width/cssW;H=520*cssW/900;ctx.setTransform(scale,0,0,scale,0,0)}
window.addEventListener("resize",resize); resize();

function board(){
  ctx.clearRect(0,0,900,520);
  ctx.fillStyle="#b97843";ctx.fillRect(0,0,900,520);
  // clay texture
  for(let i=0;i<100;i++){ctx.fillStyle="rgba(70,35,15,.07)";ctx.beginPath();ctx.arc(Math.random()*900,Math.random()*520,Math.random()*3,0,7);ctx.fill()}
  ctx.fillStyle="#e0b16c";ctx.fillRect(170,45,560,430);
  ctx.strokeStyle="#8d592e";ctx.lineWidth=6;ctx.strokeRect(170,45,560,430);
  // target
  ctx.beginPath();ctx.arc(450,160,75,0,7);ctx.fillStyle="#777";ctx.fill();
  ctx.beginPath();ctx.arc(450,160,53,0,7);ctx.fillStyle="#b8b8b8";ctx.fill();
  ctx.beginPath();ctx.arc(450,160,20,0,7);ctx.fillStyle="#333";ctx.fill();
  // mechas
  ctx.fillStyle="#ffdf3f";ctx.fillRect(390,126,12,8);ctx.fillRect(498,126,12,8);ctx.fillRect(390,186,12,8);ctx.fillRect(498,186,12,8);
  // guide
  if(!moving){ctx.strokeStyle="rgba(255,255,255,.35)";ctx.setLineDash([8,8]);ctx.beginPath();ctx.moveTo(tejo.x,tejo.y);ctx.lineTo(aimX,aimY);ctx.stroke();ctx.setLineDash([])}
  // tejo
  ctx.beginPath();ctx.arc(tejo.x,tejo.y,tejo.r,0,7);ctx.fillStyle="#222";ctx.fill();ctx.strokeStyle="#ddd";ctx.lineWidth=3;ctx.stroke();
  ctx.beginPath();ctx.arc(tejo.x,tejo.y,7,0,7);ctx.fillStyle="#888";ctx.fill();
}

function pointer(e){
  if(moving)return;
  const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*900/r.width,y=(e.clientY-r.top)*520/r.height;
  aimX=Math.max(190,Math.min(710,x));aimY=Math.max(70,Math.min(430,y));board();
}
canvas.addEventListener("pointermove",pointer);

function throwTejo(){
  if(moving)return;
  moving=true; throwBtn.disabled=true;
  const p=Number(power.value)/100;
  const dx=aimX-tejo.x,dy=aimY-tejo.y;
  const targetX=tejo.x+dx*(0.35+0.65*p),targetY=tejo.y+dy*(0.35+0.65*p);
  const sx=tejo.x,sy=tejo.y,start=performance.now(),dur=650;
  function anim(t){
    const k=Math.min(1,(t-start)/dur),e=1-Math.pow(1-k,3);
    tejo.x=sx+(targetX-sx)*e;tejo.y=sy+(targetY-sy)*e;board();
    if(k<1){requestAnimationFrame(anim)}else{finishThrow()}
  }
  requestAnimationFrame(anim);
}

function finishThrow(){
  const d=Math.hypot(tejo.x-450,tejo.y-160);
  let pts=0;
  if(d<24)pts=6; else if(d<58)pts=3; else if(d<95)pts=1;
  score+=pts; scoreEl.textContent=score;
  msg.textContent=pts?`¡Buen lanzamiento! +${pts} punto${pts>1?"s":""}.`:"Esta vez no sumaste puntos.";
  round++;
  if(round>5){
    roundEl.textContent="5";turnEl.textContent="Final";
    msg.textContent+=` Partida terminada: ${score} puntos.`;
    throwBtn.disabled=true; return;
  }
  roundEl.textContent=round;
  tejo={x:450,y:465,r:18,active:true};moving=false;throwBtn.disabled=false;board();
}
throwBtn.addEventListener("click",throwTejo);
resetBtn.addEventListener("click",()=>{score=0;round=1;moving=false;throwBtn.disabled=false;scoreEl.textContent=0;roundEl.textContent=1;turnEl.textContent="Jugador";msg.textContent="Desliza sobre la cancha para apuntar y luego lanza.";tejo={x:450,y:465,r:18,active:true};aimX=450;aimY=220;board()});
board();