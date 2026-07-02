
function buscarEscola(){
const valor=document.getElementById('escola').value;
if(valor.trim()!==''){window.location='escola.html';}
else{alert('Digite o nome da escola');}
}
document.addEventListener('DOMContentLoaded',()=>{
document.querySelectorAll('.counter').forEach(c=>{
let target=+c.dataset.target,count=0;
let step=Math.ceil(target/50);
let i=setInterval(()=>{
count+=step;
if(count>=target){count=target;clearInterval(i);}
c.textContent=count;
},30);
});
});


function publicarPost(){
 const titulo=document.getElementById('tituloPost').value;
 const texto=document.getElementById('textoPost').value;
 const arquivo=document.getElementById('imagemPost').files[0];

 if(!titulo || !texto){
   alert('Preencha o título e a mensagem.');
   return;
 }

 const reader = new FileReader();
 reader.onload = function(e){
   const area = document.getElementById('muralFamilia');
   area.innerHTML =
      '<div class="card"><h3>'+titulo+'</h3><p>'+texto+'</p>' +
      (e.target.result ? '<img src="'+e.target.result+'" style="max-width:300px">' : '') +
      '</div>' + area.innerHTML;
 };

 if(arquivo){ reader.readAsDataURL(arquivo); }
 else{ reader.onload({target:{result:''}}); }
}
