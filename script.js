/* MATRIX RAIN */
const canvas=document.getElementById("matrix");
const ctx=canvas.getContext("2d");

canvas.height=window.innerHeight;
canvas.width=window.innerWidth;

const letters="01アカサタナハマヤラワ";
const fontSize=14;
const columns=canvas.width/fontSize;

const drops=[];
for(let x=0;x<columns;x++) drops[x]=1;

function draw(){
  ctx.fillStyle="rgba(0,0,0,0.05)";
  ctx.fillRect(0,0,canvas.width,canvas.height);

  ctx.fillStyle="#00ff9c";
  ctx.font=fontSize+"px monospace";

  for(let i=0;i<drops.length;i++){
    const text=letters[Math.floor(Math.random()*letters.length)];
    ctx.fillText(text,i*fontSize,drops[i]*fontSize);

    if(drops[i]*fontSize>canvas.height && Math.random()>0.975)
      drops[i]=0;

    drops[i]++;
  }
}
setInterval(draw,33);

/* SCROLL REVEAL */
function reveal(){
  document.querySelectorAll('.card').forEach(card=>{
    const top=card.getBoundingClientRect().top;
    if(top<window.innerHeight-80) card.classList.add('active');
  });
}
window.addEventListener('scroll',reveal);
reveal();

/* IMAGE MODAL */
document.querySelectorAll('.project img').forEach(img=>{
  img.addEventListener('click',()=>{
    const modal=document.createElement('div');
    modal.style.position='fixed';
    modal.style.inset=0;
    modal.style.background='rgba(0,0,0,.9)';
    modal.style.display='flex';
    modal.style.alignItems='center';
    modal.style.justifyContent='center';
    modal.style.zIndex=999;

    const big=document.createElement('img');
    big.src=img.src;
    big.style.maxWidth='85%';
    big.style.maxHeight='85%';
    modal.appendChild(big);

    modal.onclick=()=>modal.remove();
    document.body.appendChild(modal);
  });
});

/* PROJECT POPUP NAME */
document.querySelectorAll('.project').forEach(card=>{
  card.onclick=()=>{
    const text=card.innerText.trim();
    const pop=document.createElement('div');
    pop.textContent=text;
    pop.style.position='fixed';
    pop.style.bottom='30px';
    pop.style.right='30px';
    pop.style.background='black';
    pop.style.color='#00ff9c';
    pop.style.padding='10px 18px';
    pop.style.border='1px solid #00ff9c';
    pop.style.borderRadius='6px';
    pop.style.zIndex=999;
    document.body.appendChild(pop);
    setTimeout(()=>pop.remove(),2000);
  }
});