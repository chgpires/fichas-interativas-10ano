const solutions={
  "1.1":"Opção correta: (B) partilha de pares de eletrões de valência entre os átomos intervenientes. Na ligação covalente, átomos com elevada eletronegatividade (tipicamente não metais) atingem uma configuração eletrónica mais estável através da partilha de pares de eletrões de valência. A opção (A) refere-se à ligação iónica, a (C) à ligação metálica e a (D) é fisicamente incorreta (os protões não são transferidos em reações químicas).",
  "1.2":"Opção correta: (A) simples, dupla e tripla. O flúor (grupo 17) tem 7 eletrões de valência e partilha 1 par eletrónico no F₂ (ligação simples); o oxigénio (grupo 16) tem 6 eletrões de valência e partilha 2 pares no O₂ (ligação dupla); o azoto (grupo 15) tem 5 eletrões de valência e partilha 3 pares no N₂ (ligação tripla).",
  "1.3":"Opção correta: (B) à distância a que a energia potencial do sistema atinge um mínimo. A distância internuclear de equilíbrio (comprimento de ligação) corresponde ao estado de maior estabilidade do sistema, onde as forças atrativas (núcleo-eletrões) e repulsivas (núcleo-núcleo e eletrões-eletrões) se equilibram e a energia potencial é mínima.",
  "2.1":"Hidrogénio (₁H): 1s¹ (1 eletrão de valência). Azoto (₇N): 1s² 2s² 2p³ → configuração de valência: 2s² 2p³ (5 eletrões de valência). Cloro (₁₇Cl): 1s² 2s² 2p⁶ 3s² 3p⁵ → configuração de valência: 3s² 3p⁵ (7 eletrões de valência).",
  "2.2":"Na molécula de Cl₂ (14 e⁻ de valência no total), cada átomo de cloro completa o octeto partilhando um par de eletrões e mantendo três pares não ligantes. Na molécula de NH₃ (8 e⁻ de valência no total), o átomo central de azoto estabelece três ligações simples com os átomos de hidrogénio (regra do dupleto) e mantém um par não ligante. Representa todos os pares ligantes e não ligantes (6 pares no Cl₂ e 1 par no N do NH₃).",
  "2.3":"Cl₂: 1 par de eletrões ligantes (2 eletrões ligantes) e 6 pares de eletrões não ligantes (12 eletrões não ligantes; 3 em cada átomo de Cl). NH₃: 3 pares de eletrões ligantes (6 eletrões ligantes) e 1 par de eletrões não ligantes (2 eletrões não ligantes, no átomo de N).",
  "2.4":"Molécula de Cl₂: ligação covalente simples (Cl—Cl). Molécula de NH₃: três ligações covalentes simples (N—H). Ambas as ligações são simples, associando-se à partilha de um único par de eletrões entre cada par de átomos ligados.",
  "3.1":"À medida que aumenta o número de eletrões partilhados entre os dois átomos de carbono (da ligação simples C—C para a dupla C=C e para a tripla C≡C), o comprimento de ligação diminui (de 154 pm para 134 pm e 120 pm). O aumento da densidade eletrónica na região internuclear intensifica as forças de atração eletrostática entre os núcleos positivamente carregados e os eletrões partilhados, aproximando mais os dois núcleos até se atingir um novo equilíbrio com as forças repulsivas.",
  "3.2":"Da ligação simples para a ligação tripla, os átomos de carbono ficam mais próximos (menor comprimento de ligação) e existe um maior número de pares de eletrões partilhados a atrair simultaneamente os dois núcleos. Consequentemente, a ligação torna-se mais forte (maior estabilidade), sendo necessário fornecer maior quantidade de energia (maior energia de ligação: 347 < 611 < 837 kJ mol⁻¹) para vencer essas forças de atração e quebrar a ligação."
};
const checks={
 hconfig:t=>/1s\s*\^?\s*1/.test(t),nconfig:t=>/2s\s*\^?\s*2/.test(t)&&/2p\s*\^?\s*3/.test(t),clconfig:t=>/3s\s*\^?\s*2/.test(t)&&/3p\s*\^?\s*5/.test(t),
 clbond:t=>/cl\s*[-—–]\s*cl|cl2/.test(t),nhbonds:t=>/n\s*[-—–]\s*h/.test(t)||(/nh3/.test(t)&&/tres|3/.test(t)),nhlone:t=>/nao ligante|nao ligantes|par isolado|par livre/.test(t),
 clpairs:t=>/cl2/.test(t)&&/1\s*par/.test(t)&&/6\s*par/.test(t),nhpairs:t=>/nh3/.test(t)&&/3\s*par/.test(t)&&/1\s*par/.test(t),clsingle:t=>/cl2/.test(t)&&/simples?/.test(t),nhsingle:t=>/nh3/.test(t)&&/simples?/.test(t),
 lengthtrend:t=>/diminui|menor/.test(t)&&(/154/.test(t)||/134/.test(t)||/120/.test(t)),attraction:t=>/atrac/.test(t)&&/repuls/.test(t),energytrend:t=>/aument/.test(t)&&(/347/.test(t)||/837/.test(t)),stronger:t=>/forte|est[aá]vel|energia|quebrar|dissociar/.test(t)
};
const groups=[['1.1','1.2','1.3'],['2.1','2.2','2.3','2.4'],['3.1','3.2']];
function norm(s){return s.toLocaleLowerCase('pt-PT').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g,c=>String('⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c))).replace(/[₀₁₂₃₄₅₆₇₈₉]/g,c=>String('₀₁₂₃₄₅₆₇₈₉'.indexOf(c))).replace(/−/g,'-').replace(/\s+/g,' ').trim()}
function result(el,state,msg){const f=el.querySelector('.feedback');f.className=`feedback ${state}`;f.textContent=msg}
function isCorrect(el){const type=el.dataset.kind;if(type==='choice'){const selected=el.querySelector('input:checked');return selected?.value===el.dataset.answer}const text=norm(el.querySelector('textarea').value);if(!text)return null;return el.dataset.need.split(',').every(k=>checks[k](text))}
function grade(el){const ok=isCorrect(el);if(ok===null){result(el,'neutral','Ainda não respondeste.');return null}result(el,ok?'success':'error',ok?'Atividade concluída com sucesso!':'Resposta incorreta. Revê os elementos pedidos e tenta novamente.');return ok}
function line(q){return `<p class="solution-line"><strong>${q} -</strong> ${solutions[q]}</p>`}
document.querySelectorAll('.group').forEach((group,index)=>{
 const items=[...group.querySelectorAll('.question')];
 items.forEach((item,itemIndex)=>{
  const q=groups[index][itemIndex];
  const content=document.createElement('div');content.className='question-content';
  const legend=item.querySelector(':scope > legend');
  const prompt=item.querySelector(':scope > p:first-child');
  [...item.children].forEach(child=>{if(child!==legend&&child!==prompt)content.append(child)});
  if(legend)item.append(legend);
  if(prompt){prompt.classList.add('question-prompt');item.append(prompt)}
  item.append(content);
  const solution=document.createElement('div');solution.className='item-solution';solution.hidden=true;solution.innerHTML=line(q);item.append(solution);
 });
 group.querySelector('.check-group').addEventListener('click',()=>{let answered=0,correct=0;items.forEach(el=>{const r=grade(el);if(r!==null){answered++;if(r)correct++}});if(answered===items.length&&correct===items.length){const b=group.querySelector('.check-group');b.setAttribute('aria-label','Grupo corrigido com sucesso')} });
 const toggle=group.querySelector('.toggle-group');
 toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Ocultar solução do grupo':'Mostrar solução do grupo';group.classList.toggle('solutions-open',open);group.querySelectorAll('.item-solution').forEach(solution=>solution.hidden=!open)});
});
const all=document.getElementById('toggle-all'),allBox=document.getElementById('all-solutions-content');allBox.innerHTML=groups.map((g,i)=>`<section class="group"><h2>${document.querySelectorAll('.group h2')[i].textContent}</h2>${g.map(line).join('')}</section>`).join('');all.addEventListener('click',()=>{const open=all.getAttribute('aria-expanded')!=='true';all.setAttribute('aria-expanded',String(open));all.textContent=open?'Ocultar soluções':'Mostrar soluções';allBox.hidden=!open});

