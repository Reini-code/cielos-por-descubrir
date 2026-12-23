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
$("skySelect").addEventListener("change",e=>{pointer=null;activeStroke=null;sketchIndex=Number(e.currentTarget.value);$("sketchImage").src=sketchSkies[sketchIndex].file;redraw();$("sketchStatus").textContent="";});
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
   cover(c,img,pad,pad,innerW,innerH);
   c.save();c.translate(pad,pad);drawStrokes(c,innerW,innerH,current());c.restore();
   const title=$("caption").value.trim()||"Una nube que solo yo vi";
   c.fillStyle="#304d52";c.font="italic 43px Georgia";const titleLines=lines(c,title,innerW-25).slice(0,2);
   titleLines.forEach((line,i)=>c.fillText(line,pad,innerH+pad+63+i*47,innerW));
   c.fillStyle="#718884";c.font="500 22px Arial";c.fillText("CIELOS POR DESCUBRIR · "+sketchSkies[sketchIndex].name.toUpperCase(),pad,output.height-35);
   const blob=await new Promise(resolve=>output.toBlob(resolve,"image/png"));if(!blob)throw Error("No se pudo exportar");
   const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="mi-postal-del-cielo.png";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);
   status.textContent="¡Tu postal está lista! Conserva ese pedacito de cielo.";
 }catch{status.textContent="No pudimos guardar la postal. Inténtalo de nuevo cuando cargue la imagen.";}finally{$("savePostcard").disabled=false;}
});
