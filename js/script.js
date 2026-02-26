let checks = document.querySelectorAll('[data-preco]');
let totalSpan = document.getElementById('total');

if(checks){
checks.forEach(c=>{
  c.onchange=()=>{
    let total=0;
    checks.forEach(x=>{
      if(x.checked) total+=Number(x.dataset.preco);
    });
    totalSpan.innerText=total;
  }
})
}

function salvarAgendamento(){
  let data=document.getElementById('data').value;
  let hora=document.getElementById('hora').value;
  let nome=document.getElementById('nome').value;
  let tel=document.getElementById('telefone').value;

  let serv=[];
  checks.forEach(x=>{if(x.checked) serv.push(x.value)})

  let ag={
    data,hora,nome,tel,
    servicos:serv,
    total:totalSpan.innerText
  }

  let lista=JSON.parse(localStorage.getItem('agenda')||'[]');
  lista.push(ag);
  localStorage.setItem('agenda',JSON.stringify(lista));

  alert("Agendado!");
}

function mostrarAdmin(){
  let lista=JSON.parse(localStorage.getItem('agenda')||'[]');
  let div=document.getElementById('lista');
  div.innerHTML=lista.map(a=>`
    <div class="service-item">
      ${a.data} ${a.hora} | ${a.nome} | ${a.servicos.join(", ")} | R$${a.total}
    </div>
  `).join('')
}

function baixarTXT(){
  let lista=localStorage.getItem('agenda');
  let blob=new Blob([lista],{type:"text/plain"});
  let a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download="agenda.txt";
  a.click();
}