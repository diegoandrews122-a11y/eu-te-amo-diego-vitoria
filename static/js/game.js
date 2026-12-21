(() => {
  const canvas = document.getElementById("game-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const W=900,H=420, ground=344;
  const levels=[
    {title:"O começo — no tatame", sky:"#dcecf8", ground:"#d8c8b5", floor:"#a9c2d2", goal:"Encontre a Vitória no tatame.", setting:"dojo"},
    {title:"Nossa caminhada", sky:"#f7e9e8", ground:"#e7d9ca", floor:"#d8b7c1", goal:"Continue avançando. Cada fase é uma lembrança.", setting:"garden"},
    {title:"Fortaleza — nossa primeira praia juntos", sky:"#cde8f6", ground:"#f1dfbd", floor:"#78b5d0", goal:"Chegue até a Vitória na praia!", setting:"beach"}
  ];
  let level=0, x=90, y=ground-52, vx=0, vy=0, jumping=false, won=false, keys={};
  const player={w:30,h:52};
  const goalX=790;
  function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h);}
  function drawCharacter(px,py,kind){
    // compact original pixel-art people; intentionally stylized, not photo edits
    const isDiego=kind==="diego";
    const skin="#b87958", hair=isDiego?"#211b1a":"#171719";
    const shirt=isDiego?"#f5f5f2":"#f7e7ed";
    // hair / head
    rect(px+7,py+3,18,17,hair); rect(px+4,py+8,24,15,skin);
    if(isDiego){rect(px+5,py+2,22,7,hair);rect(px+3,py+7,5,6,hair);rect(px+25,py+7,5,6,hair);}
    else {rect(px+4,py+3,5,38,hair);rect(px+25,py+3,6,42,hair);rect(px+2,py+35,7,14,hair);rect(px+26,py+36,7,13,hair);}
    rect(px+10,py+14,3,2,"#27212a");rect(px+20,py+14,3,2,"#27212a");
    rect(px+10,py+24,14,17,shirt);rect(px+7,py+40,20,5,isDiego?"#315b83":"#d99bad");
    rect(px+9,py+45,6,7,"#31445b");rect(px+20,py+45,6,7,"#31445b");
  }
  function background(){
    const L=levels[level];rect(0,0,W,H,L.sky);
    if(level===0){
      // dojo wall and tatami
      rect(0,80,W,230,"#e9e0d4");for(let i=0;i<9;i++)rect(i*110+10,80,2,230,"#d6c8b8");
      rect(0,300,W,44,"#b5c8d0");for(let i=0;i<9;i++)rect(i*110,300,2,44,"#8daebd");
      rect(45,115,130,12,"#c8a78b");rect(70,95,78,18,"#fffaf2");
      rect(0,ground,W,H-ground,L.floor);
    } else if(level===1){
      rect(0,260,W,84,"#d8e5d3");rect(0,ground,W,H-ground,L.floor);
      for(let i=0;i<8;i++){rect(i*130+20,220,20,50,"#8fb59b");rect(i*130+10,205,40,30,"#a7c7a7");}
      rect(650,245,100,10,"#e9c9d1");
    } else {
      rect(0,240,W,104,"#e8f5fb");rect(0,ground,W,H-ground,L.floor);
      rect(0,300,W,44,"#e8d1a9");rect(0,270,W,30,"#7ebbd5");
      // sun and soft clouds
      ctx.fillStyle="#fff0c9";ctx.beginPath();ctx.arc(730,90,38,0,Math.PI*2);ctx.fill();
      rect(120,100,90,8,"#f4fbff");rect(150,91,55,8,"#f4fbff");
      for(let i=0;i<6;i++){rect(40+i*150,330,18,3,"#d4b98d");}
      // sea lines
      for(let i=0;i<4;i++){rect(30+i*210,286+(i%2)*8,70,3,"#d9f0f7");}
    }
    // finish marker
    rect(goalX+10,ground-95,4,95,"#fffdf9");rect(goalX+14,ground-95,42,25,"#315b83");rect(goalX+14,ground-95,42,4,"#d99bad");
    rect(0,ground,W,4,"#ffffff88");
  }
  function draw(){
    background();
    drawCharacter(x,y,"diego");
    drawCharacter(goalX,y,"victoria");
    // tiny hearts float above the goal
    rect(goalX+12,y-20,5,5,"#315b83");rect(goalX+22,y-20,5,5,"#9fc6e2");rect(goalX+17,y-15,5,5,"#315b83");
    // progress label
    ctx.fillStyle="#385a78";ctx.font="bold 14px 'DM Sans', sans-serif";ctx.fillText("DIEGO",x-2,y+70);ctx.fillText("VITÓRIA",goalX-8,y+70);
    if(won){ctx.fillStyle="rgba(255,253,249,.82)";ctx.fillRect(0,0,W,H);ctx.fillStyle="#315b83";ctx.textAlign="center";ctx.font="bold 32px 'DM Sans',sans-serif";ctx.fillText(level===2?"Vocês chegaram juntos! ♡":"Boa! Mais uma lembrança desbloqueada.",W/2,185);ctx.font="18px 'DM Sans',sans-serif";ctx.fillText(level===2?"Essa praia sempre vai ter um lugar especial.":"Prepare-se para a próxima fase.",W/2,222);ctx.textAlign="left";}
  }
  function update(){
    if(!won){
      vx=(keys.ArrowRight||keys.d?3.2:0)-(keys.ArrowLeft||keys.a?3.2:0);
      x=Math.max(12,Math.min(goalX,x+vx));
      if((keys[" "]||keys.ArrowUp||keys.w)&&!jumping){vy=-10;jumping=true;}
      y+=vy;vy+=.48;if(y>=ground-player.h){y=ground-player.h;vy=0;jumping=false;}
      if(x>=goalX-38){won=true;document.getElementById("game-message").textContent=level===2?"Vocês se encontraram! Essa lembrança é de vocês.":"Fase concluída!";document.getElementById("game-next").hidden=false;}
    }
    draw();requestAnimationFrame(update);
  }
  function reset(){x=90;y=ground-player.h;vx=0;vy=0;jumping=false;won=false;document.getElementById("game-next").hidden=true;document.getElementById("game-message").textContent=levels[level].goal;document.getElementById("level-number").textContent=level+1;document.getElementById("level-title").textContent=levels[level].title;}
  function setKey(k,v){keys[k]=v;}
  document.addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight","ArrowUp"," "].includes(e.key))e.preventDefault();setKey(e.key,true);});
  document.addEventListener("keyup",e=>setKey(e.key,false));
  const bindHold=(id,key)=>{const b=document.getElementById(id);b.addEventListener("pointerdown",e=>{e.preventDefault();setKey(key,true)});["pointerup","pointerleave","pointercancel"].forEach(ev=>b.addEventListener(ev,()=>setKey(key,false)));};
  bindHold("left-btn","ArrowLeft");bindHold("right-btn","ArrowRight");bindHold("jump-btn"," ");
  document.getElementById("game-restart").addEventListener("click",reset);
  document.getElementById("game-next").addEventListener("click",()=>{if(level<2){level++;reset();}else{level=0;reset();}});
  reset();update();
})();