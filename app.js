"use strict";
const $=id=>document.getElementById(id);
const skies=[
  {name:"Amanecer",time:384,icon:"☼",chapter:"Capítulo 01 · Comenzar",title:"Una ventana que se abre.",body:"La mañana empezó despacio. El sol no tenía prisa, y las nubes parecían flotar sobre un mundo que todavía estaba despertando. Una nube nueva apareció en el horizonte: no sabía adónde iba, pero sí que tenía todo un cielo por delante.",quote:"“Que nunca te falten amaneceres que te hagan pensar: hoy puede ser un día bonito.”",color:"#f4dfc4",ink:"#5d4639",file:"amanecer.webp"},
  {name:"Día",time:812,icon:"☁",chapter:"Capítulo 02 · Imaginar",title:"Un infinito de formas.",body:"Para el mediodía la pequeña nube se había convertido en algo distinto. Tal vez un conejo enorme, un barco sin velas o un dragón que había olvidado echar fuego. Y alguien, desde abajo, sonrió al descubrir su nueva forma. La imaginación había hecho especial un día cualquiera.",quote:"“Lo bonito no siempre está en lugares extraordinarios. A veces solo hay que levantar un poquito la mirada.”",color:"#dce9e7",ink:"#31555a",file:"dia.webp"},
  {name:"Atardecer",time:1111,icon:"◒",chapter:"Capítulo 03 · Detenerse",title:"El cielo de color miel.",body:"Cuando el sol comenzó a despedirse, la nube encendió sus bordes de naranja y rosa. No hizo falta decir nada: aquel instante era hermoso tal y como era. Hay cosas que duran poco y, sin embargo, se quedan con nosotros muchísimo tiempo.",quote:"“Colecciona momentos, no solamente fotografías. Aunque a veces una fotografía también guarde un pedacito de felicidad.”",color:"#f0cfbd",ink:"#69433a",file:"atardecer.webp"},
  {name:"Noche",time:1302,icon:"☾",chapter:"Capítulo 04 · Descansar",title:"El silencio también brilla.",body:"La nube llegó a la noche y dejó pasar un rayito de luna entre sus bordes. Después de recorrer tantas formas y colores, se dio permiso de descansar. Mañana habría otro cielo, completamente diferente, lleno de pequeñas cosas esperando a ser descubiertas.",quote:"“No todos los días tienen que ser espectaculares. Algunos solo necesitan un poquito de paz y un cielo tranquilo.”",color:"#2e425e",ink:"#e8e9f1",file:"noche.webp"}
];
let chapterIndex=0;
const pictures=[...document.querySelectorAll(".scene-img")];
const controls=[...document.querySelectorAll("[data-scene]")];
function clock(minutes){const n=Math.round(minutes);return String(Math.floor(n/60)%24).padStart(2,"0")+":"+String(n%60).padStart(2,"0");}
function showSky(value){
  const position=Math.max(0,Math.min(3,Number(value)/100)),base=Math.floor(position),fraction=position-base,next=Math.min(3,base+1),index=Math.round(position);
  pictures.forEach((img,i)=>{img.style.opacity=i===base?1:i===next?fraction:0;img.setAttribute("aria-hidden",String(i!==index));});
  const sky=skies[index],minutes=skies[base].time+(skies[next].time-skies[base].time)*fraction;
  const displayedTime=clock(minutes);
  $("sceneName").textContent=sky.name;$("sceneTime").textContent=displayedTime;$("sliderTime").textContent=sky.name+" · "+displayedTime;
  $("timeSlider").setAttribute("aria-valuetext",sky.name+", "+displayedTime);
  if(chapterIndex!==index||$("storyTitle").textContent!==sky.title){
    $("chapter").textContent=sky.chapter;$("storyIcon").textContent=sky.icon;$("storyTitle").textContent=sky.title;$("storyBody").textContent=sky.body;$("storyQuote").textContent=sky.quote;
  }else if(index===0){$("storyBody").textContent=sky.body;}
  $("story").style.setProperty("--scene-color",sky.color);$("story").style.setProperty("--scene-ink",sky.ink);
  controls.forEach(b=>{const selected=Number(b.dataset.scene)===index;b.classList.toggle("active",selected);b.setAttribute("aria-pressed",String(selected));});
  $("previous").disabled=position===0;
  $("next").innerHTML=index===3?'Volver al amanecer <span>↻</span>':'Siguiente cielo <span>→</span>';
  chapterIndex=index;
}
function selectSky(index){index=Math.max(0,Math.min(3,index));$("timeSlider").value=index*100;showSky(index*100);}
$("timeSlider").addEventListener("input",e=>showSky(e.currentTarget.value));
controls.forEach(b=>b.addEventListener("click",()=>selectSky(Number(b.dataset.scene))));
$("previous").addEventListener("click",()=>selectSky(Math.max(0,chapterIndex-1)));
$("next").addEventListener("click",()=>selectSky((chapterIndex+1)%4));
showSky(0);
const cloudShapes=[
  {name:"Gato",label:"Un gatito",file:"nube-gato.webp",alt:"Una nube blanca con forma de gato sentado",phrase:"Hasta el cielo sabe que a veces viene bien una compañía silenciosa y un pequeño gato que se queda cerca."},
  {name:"Conejo",label:"Un conejito",file:"nube-conejo.webp",alt:"Una nube con la silueta de un conejo de orejas largas",phrase:"A veces la felicidad es tan sencilla como una nube con orejitas que te hace sonreír sin darte cuenta."},
  {name:"Ballena",label:"Una ballena",file:"nube-ballena.webp",alt:"Una nube que parece una ballena nadando en el aire",phrase:"En algún lugar del cielo, una ballena se olvidó de que tenía que vivir en el mar y decidió nadar entre las nubes."},
  {name:"Mariposa",label:"Una mariposa",file:"nube-mariposa.webp",alt:"Una nube de cuatro alas semejante a una mariposa",phrase:"Que siempre tengas libertad para cambiar de forma, tomar tu propio camino y disfrutar tus alas."},
  {name:"Corazón",label:"Un corazón",file:"nube-corazon.webp",alt:"Una nube esponjosa con forma de corazón",phrase:"Un corazoncito de nube para recordarte que los detalles sencillos también pueden iluminar un día."},
  {name:"Barquito",label:"Un barquito",file:"nube-barco.webp",alt:"Una nube con la silueta de un pequeño barco de vela",phrase:"Algunos viajes empiezan sin mapa: basta mirar arriba e imaginar hacia dónde podría llevarte el viento."}
];
let cloudIndex=0;
const cloudOptions=[...document.querySelectorAll(".cloud-option")];
function selectCloud(index){
  if(!Number.isInteger(index)||index<0||index>=cloudShapes.length)return;
  cloudIndex=index;const shape=cloudShapes[index],photo=$("cloudPhoto");
  photo.src=shape.file;photo.alt=shape.alt;photo.classList.remove("cloud-arrive");void photo.offsetWidth;photo.classList.add("cloud-arrive");
  $("cloudName").textContent=shape.label;$("cloudPhrase").textContent=shape.phrase;
  cloudOptions.forEach((b,i)=>{const active=i===index;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));});
}
cloudOptions.forEach(b=>b.addEventListener("click",()=>selectCloud(Number(b.dataset.cloud))));
$("randomCloud").addEventListener("click",()=>selectCloud((cloudIndex+1+Math.floor(Math.random()*(cloudShapes.length-1)))%cloudShapes.length));
const sketchSkies=[...skies,...cloudShapes];
const canvas=$("drawing"),frame=$("sketchFrame"),ctx=canvas.getContext("2d");
let sketchIndex=1,color="#ffffff",pointer=null,activeStroke=null;
const sketches=sketchSkies.map(()=>[]);
// La luz se interpola a lo largo de 24 horas: tonos cálidos en el horizonte y fríos de noche.
const lightFrames=[
  {t:0, b:.39, s:.74, sep:.08, hue:12, contrast:1.13, top:[33,56,126,.32], bottom:[75,89,158,.19]},
  {t:270,b:.43,s:.78,sep:.10,hue:9,contrast:1.10,top:[49,58,130,.30],bottom:[140,103,171,.20]},
  {t:330,b:.68,s:.92,sep:.28,hue:-16,contrast:1.01,top:[130,119,184,.24],bottom:[255,152,160,.57]},
  {t:390,b:.96,s:1.06,sep:.35,hue:-21,contrast:1.02,top:[135,172,238,.14],bottom:[255,179,100,.55]},
  {t:540,b:1.02,s:1.03,sep:.08,hue:-4,contrast:1,top:[140,198,247,.04],bottom:[255,228,172,.20]},
  {t:780,b:1,s:1,sep:0,hue:0,contrast:1,top:[0,0,0,0],bottom:[0,0,0,0]},
  {t:960,b:1.01,s:1.05,sep:.08,hue:-5,contrast:1,top:[125,166,240,.04],bottom:[255,220,153,.23]},
  {t:1050,b:.96,s:1.13,sep:.27,hue:-16,contrast:1.02,top:[148,131,207,.17],bottom:[255,148,91,.55]},
  {t:1110,b:.84,s:1.23,sep:.51,hue:-17,contrast:1.06,top:[119,100,175,.36],bottom:[255,118,72,.72]},
  {t:1170,b:.66,s:.98,sep:.32,hue:-10,contrast:1.05,top:[63,64,155,.43],bottom:[227,104,158,.48]},
  {t:1260,b:.45,s:.81,sep:.12,hue:12,contrast:1.13,top:[43,66,146,.39],bottom:[111,91,170,.24]},
  {t:1439,b:.39,s:.74,sep:.08,hue:12,contrast:1.13,top:[33,56,126,.32],bottom:[75,89,158,.19]}
];
let cloudMinute=780;
const lightPresetButtons=[...document.querySelectorAll("[data-light]")];
function lightForTime(minute){
  minute=Math.max(0,Math.min(1439,Number(minute)));
  let r=lightFrames.findIndex(x=>x.t>=minute);if(r<=0)r=1;
  const a=lightFrames[r-1],b=lightFrames[r],f=(minute-a.t)/(b.t-a.t);
  const mix=(x,y)=>x+(y-x)*f,n=k=>mix(a[k],b[k]),rgba=k=>"rgba("+a[k].map((v,i)=>i===3?mix(v,b[k][i]).toFixed(3):Math.round(mix(v,b[k][i]))).join(",")+")";
  const filter="brightness("+n("b").toFixed(3)+") contrast("+n("contrast").toFixed(3)+") sepia("+n("sep").toFixed(3)+") saturate("+n("s").toFixed(3)+") hue-rotate("+n("hue").toFixed(2)+"deg)";
  const top=rgba("top"),bottom=rgba("bottom");
  const period=minute<330||minute>=1260?"Noche":minute<540?"Amanecer":minute<1050?"Día":minute<1170?"Atardecer":"Hora azul";
  return{filter,top,bottom,period,time:clock(minute)};
}
function applyTint(image,tint,light){
  image.style.filter=light?light.filter:"none";
  tint.style.background=light?"linear-gradient(180deg,"+light.top+","+light.bottom+")":"transparent";
}
function updateSketchLight(){
  const light=sketchIndex>=skies.length?lightForTime(cloudMinute):null;
  applyTint($("sketchImage"),$("sketchTint"),light);
  $("sketchLightNote").hidden=!light;
  $("sketchLightNote").textContent=light?"Luz de la postal: "+light.period+" · "+light.time:"";
}
function setCloudTime(minute){
  cloudMinute=Math.max(0,Math.min(1439,Math.round(Number(minute))));
  const light=lightForTime(cloudMinute);
  applyTint($("cloudPhoto"),$("cloudTint"),light);
  $("cloudTime").value=String(cloudMinute);
  $("cloudTime").setAttribute("aria-valuetext",light.time+", "+light.period);
  $("cloudTimeLabel").textContent=light.time+" · "+light.period;
  $("cloudTimeCaption").textContent=light.period+" · "+light.time;
  lightPresetButtons.forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.light)===cloudMinute)));
  updateSketchLight();
}
$("cloudTime").addEventListener("input",e=>setCloudTime(e.currentTarget.value));
lightPresetButtons.forEach(b=>b.addEventListener("click",()=>setCloudTime(b.dataset.light)));
setCloudTime(780);

const current=()=>sketches[sketchIndex];
function drawStrokes(context,width,height,strokes){
  context.save();context.lineCap="round";context.lineJoin="round";context.lineWidth=Math.max(2.5,width*.0047);
  for(const s of strokes){
    if(!s.points.length)continue;
    const p=s.points[0];context.strokeStyle=s.color;context.fillStyle=s.color;context.shadowColor="#142c4499";context.shadowBlur=3;
    context.beginPath();context.moveTo(p.x*width,p.y*height);
    if(s.points.length===1){context.arc(p.x*width,p.y*height,context.lineWidth/2,0,Math.PI*2);context.fill();}else{for(let i=1;i<s.points.length;i++)context.lineTo(s.points[i].x*width,s.points[i].y*height);context.stroke();}
  }context.restore();
}
function redraw(){if(!ctx)return;ctx.clearRect(0,0,canvas.width,canvas.height);drawStrokes(ctx,canvas.width,canvas.height,current());$("drawingHint").hidden=current().length>0;$("undo").disabled=!current().length;$("clear").disabled=!current().length;}
function resizeCanvas(){const rect=frame.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.max(1,Math.round(rect.width*dpr));canvas.height=Math.max(1,Math.round(rect.height*dpr));redraw();}
function point(e){const r=canvas.getBoundingClientRect();return{x:Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y:Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))};}
canvas.addEventListener("pointerdown",e=>{
 if(!ctx||pointer!==null||(e.pointerType==="mouse"&&e.button!==0))return;
 e.preventDefault();pointer=e.pointerId;canvas.setPointerCapture(pointer);activeStroke={color,points:[point(e)]};current().push(activeStroke);redraw();
});
canvas.addEventListener("pointermove",e=>{if(pointer!==e.pointerId||!activeStroke)return;activeStroke.points.push(point(e));redraw();});
function end(e){if(pointer!==e.pointerId)return;pointer=null;activeStroke=null;}
canvas.addEventListener("pointerup",end);canvas.addEventListener("pointercancel",end);canvas.addEventListener("lostpointercapture",end);
if(typeof ResizeObserver!=="undefined")new ResizeObserver(resizeCanvas).observe(frame);else window.addEventListener("resize",resizeCanvas);
resizeCanvas();
$("undo").addEventListener("click",()=>{current().pop();redraw();});
$("clear").addEventListener("click",()=>{sketches[sketchIndex]=[];redraw();});
document.querySelectorAll(".color").forEach(b=>b.addEventListener("click",()=>{color=b.dataset.color;document.querySelectorAll(".color").forEach(c=>{const selected=c===b;c.classList.toggle("selected",selected);c.setAttribute("aria-pressed",String(selected));});}));
$("skySelect").addEventListener("change",e=>{pointer=null;activeStroke=null;sketchIndex=Number(e.currentTarget.value);$("sketchImage").src=sketchSkies[sketchIndex].file;updateSketchLight();redraw();$("sketchStatus").textContent="";});
$("cloudToNotebook").addEventListener("click",()=>{$("skySelect").value=String(skies.length+cloudIndex);$("skySelect").dispatchEvent(new Event("change"));$("cuaderno").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",block:"start"});});
function cover(context,img,dx,dy,dw,dh){const scale=Math.max(dw/img.naturalWidth,dh/img.naturalHeight),sw=dw/scale,sh=dh/scale;context.drawImage(img,(img.naturalWidth-sw)/2,(img.naturalHeight-sh)/2,sw,sh,dx,dy,dw,dh);}
function lines(context,text,maxWidth){const words=text.split(/\s+/),out=[];let line="";for(const word of words){let test=line?line+" "+word:word;if(context.measureText(test).width>maxWidth&&line){out.push(line);line=word;}else line=test;}if(line)out.push(line);return out;}
$("savePostcard").addEventListener("click",async()=>{
 const img=$("sketchImage"),status=$("sketchStatus");$("savePostcard").disabled=true;status.textContent="Preparando tu postal…";
 try{
   if(!img.complete||!img.naturalWidth)await img.decode();
   const ratio=canvas.width/canvas.height,w=1200,pad=38,innerW=w-2*pad,innerH=Math.round(innerW/ratio);
   const output=document.createElement("canvas");const footer=170;output.width=w;output.height=innerH+pad*2+footer;
   const c=output.getContext("2d");c.fillStyle="#faf7ee";c.fillRect(0,0,output.width,output.height);
   const light=sketchIndex>=skies.length?lightForTime(cloudMinute):null;
   c.save();if(light&&"filter" in c)c.filter=light.filter;cover(c,img,pad,pad,innerW,innerH);c.restore();
   if(light){c.save();c.globalCompositeOperation="soft-light";const tint=c.createLinearGradient(0,pad,0,pad+innerH);tint.addColorStop(0,light.top);tint.addColorStop(1,light.bottom);c.fillStyle=tint;c.fillRect(pad,pad,innerW,innerH);c.restore();}
   c.save();c.translate(pad,pad);drawStrokes(c,innerW,innerH,current());c.restore();
   const title=$("caption").value.trim()||"Una nube que solo yo vi";
   c.fillStyle="#304d52";c.font="italic 43px Georgia";const titleLines=lines(c,title,innerW-25).slice(0,2);
   titleLines.forEach((line,i)=>c.fillText(line,pad,innerH+pad+63+i*47,innerW));
   c.fillStyle="#718884";c.font="500 22px Arial";c.fillText("CIELOS POR DESCUBRIR · "+sketchSkies[sketchIndex].name.toUpperCase()+(light?" · "+light.time:""),pad,output.height-35);
   const blob=await new Promise(resolve=>output.toBlob(resolve,"image/png"));if(!blob)throw Error("No se pudo exportar");
   const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="mi-postal-del-cielo.png";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);
   status.textContent="¡Tu postal está lista! Conserva ese pedacito de cielo.";
 }catch{status.textContent="No pudimos guardar la postal. Inténtalo de nuevo cuando cargue la imagen.";}finally{$("savePostcard").disabled=false;}
});
