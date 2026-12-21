const $=id=>document.getElementById(id),code=$('code'),key='lab-draft-v2'
let state={},i,L,worker,timer,record
try{state=JSON.parse(sessionStorage.getItem(key)||'{}')}catch{}
const fmt=x=>typeof x==='boolean'?(x?'True':'False'):JSON.stringify(x)
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const table=(head,rows)=>'<table><tr>'+head.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</table>'
const detail=(title,body)=>'<details><summary>'+title+'</summary>'+body+'</details>'
function menu(){
 $('progress').textContent=lessons.filter((l,j)=>state[j]?.done).length+' / 20 완료'
 $('list').innerHTML=lessons.map((l,j)=>(j%5?'':'<h4>'+['01 기초 문법','02 제어문','03 데이터 처리','04 응용과 프로젝트'][j/5]+'</h4>')+'<a class="'+(j===i?'active':'')+'" href="#q'+(j+1)+'">'+(state[j]?.done?'✓ ':String(j+1).padStart(2,'0')+' ')+l.title+'</a>').join('')
}
function persist(done=false){
 state[i]={code:code.value,done:done||!!state[i]?.done}
 try{sessionStorage.setItem(key,JSON.stringify(state));$('saved').textContent='현재 탭에 저장됨'}catch{$('saved').textContent='자동 저장 불가 · 파일로 저장하세요'}
 menu()
}
function halt(msg=''){
 worker?.terminate();worker=null;clearTimeout(timer)
 $('stop').hidden=true;$('grade').disabled=$('run').disabled=false
 $('status').textContent=msg
}
function clean(){
 halt();$('trace').hidden=true;$('results').innerHTML='';$('stdout').textContent=''
 $('nums').textContent=code.value.split('\n').map((_,j)=>j+1).join('\n')
 $('nums').scrollTop=code.scrollTop
}
function load(){
 i=/^#q([1-9]|1\d|20)$/.test(location.hash)?Number(location.hash.slice(2))-1:0
 L=lessons[i];menu()
 $('lesson').innerHTML='<b>LESSON '+(i+1)+' / 20　·　'+L.topic+'</b><h1>'+L.title+'</h1><small>60분　개념 10분 → 예측 10분 → 코딩 20분 → 실행 분석 10분 → 응용 10분</small><p>'+esc(L.desc)+'</p><small>'+L.limit+'</small>'+table([...L.args.split(', '),'반환값'],L.cases.map(([x,y])=>[...x.map(fmt),fmt(y)]))+'<p>'+L.why+'</p>'+detail('개념과 시작 방법',esc(L.h1)+'<aside>'+esc(L.h2)+'</aside>함수 안의 pass를 지우고 공백 4칸 뒤에 풀이를 쓰세요. 입력은 괄호 안의 이름으로 전달됩니다. 답은 return으로 돌려주세요. print는 확인용입니다.')+detail('이번 시간의 예측 질문','마지막 예시를 손으로 풀고, 첫 예시와 결과가 달라지는 이유를 한 문장으로 적어 보세요.')
 $('review').innerHTML=detail('모범 코드와 해설','<pre>'+esc(L.answer)+'</pre>'+esc(L.note))+'<h3>응용 미션</h3>'+L.challenge+'<p><small>응용은 별도 활동입니다. 원래 풀이를 파일로 저장한 뒤 시도하세요. 자동 채점은 기본 문제 기준입니다.</small></p>'+(i<19?'<a href="#q'+(i+2)+'">다음 수업　→　'+lessons[i+1].title+'</a>':'<b>마지막 점검　함수의 입력, 조건, 반환값을 친구에게 설명해 보세요.</b>')
 $('example').innerHTML=L.cases.map((_,j)=>'<option value="'+j+'">예시 '+(j+1)+'</option>').join('')
 code.value=state[i]?.code??L.starter;$('saved').textContent=state[i]?'이전 풀이 불러옴':''
 extras();clean();document.querySelector(".practice").scrollTop=0;window.scrollTo(0,0)
}
function execute(trace){
 clean()
 const tests=trace?[L.cases[+$('example').value]]:[...L.cases,...L.more]
 if(location.protocol==='file:')return halt('GitHub Pages 주소로 접속하거나 README의 로컬 서버 방법을 사용하세요.')
 $('status').textContent='파이썬 준비 중… 첫 실행에는 시간이 걸릴 수 있습니다.'
 $('stop').hidden=false;$('grade').disabled=$('run').disabled=true
 const w=worker=new Worker('worker.js')
 timer=setTimeout(()=>halt('실행 환경을 불러오지 못했습니다. 연결을 확인하세요.'),60000)
 w.onerror=e=>halt('실행 환경 오류 · '+e.message)
 w.onmessage=({data:d})=>{
  if(w!==worker)return
  if(d==='ready'){
   clearTimeout(timer);timer=setTimeout(()=>halt('5초를 초과했습니다. 반복문이 끝나는 조건을 확인하세요.'),5000)
   $('status').textContent='실행 중…';return
  }
  const count=d.results.filter(x=>x[0]).length
  halt(d.error||(trace?(count?'선택한 예시 통과':'결과를 비교해 보세요.'):count+' / '+tests.length+' 통과'+(count===tests.length?' · 수업 완료!':'')))
  if(!trace){persist(!d.error&&count===tests.length);submitGrade(i+1,count,tests.length)}
  if(d.results.length)$('results').innerHTML=table(['입력','내 답','기대값','채점'],d.results.map(([ok,x,y],j)=>[tests[j][0].map(fmt).join(', '),x,y,ok?'통과':'다시']))
  $('stdout').textContent=d.stdout
  if(trace&&d.steps.length){
   if(d.error){while(d.steps.length>1&&d.steps.at(-1)[3]==='return')d.steps.pop()}record=d;$('trace').hidden=false;$('slider').max=d.steps.length-1;show(0)
   $('trace').scrollIntoView({block:'nearest'})
  }
 }
 w.postMessage({trace,tests,code:code.value})
}
function show(p){
 const steps=record.steps
 p=Math.min(steps.length-1,Math.max(0,p))
 const [line,name,vars,event,value,size]=steps[p],last=steps[p-1]
 $('slider').value=p;$('prev').disabled=!p;$('next').disabled=p===steps.length-1
 $('step').textContent=(p+1)+' / '+steps.length+'　'+name+' · '+line+'행 '+(event==='return'?'반환 '+value:event==='exception'?'오류 '+value:'실행 전')+(steps.length===1200?' (최대 1,200단계)':'')
 $('lines').innerHTML=code.value.split('\n').map((s,j)=>j+1===line?'<mark>▶ '+(j+1)+' '+esc(s)+'</mark>':'  '+(j+1)+' '+esc(s)).join('\n')
 $('stdout').textContent=record.stdout.slice(0,size)
 $('vars').innerHTML=Object.entries(vars).map(([k,v])=>{
 const before=last&&last[1]===name?last[2][k]:undefined
 return '<div class="'+(before!==v?'change':'')+'">'+esc(k)+' = '+(before!==undefined&&before!==v?esc(before)+' → ':'')+esc(v)+'</div>'
 }).join('')||'아직 변수가 없습니다.'
}
$('prev').onclick=()=>show(+$('slider').value-1)
$('next').onclick=()=>show(+$('slider').value+1)
$('slider').oninput=e=>show(+e.target.value)
$('run').onclick=()=>execute(true);$('grade').onclick=()=>execute(false)
$('stop').onclick=()=>halt('실행을 중지했습니다.')
$('example').onchange=clean
code.oninput=()=>{clean();persist()}
code.onscroll=()=>$('nums').scrollTop=code.scrollTop
new ResizeObserver(()=>$('nums').style.maxHeight=code.clientHeight+'px').observe(code)
code.onkeydown=e=>{
 if(e.isComposing||e.shiftKey||!['Tab','Enter'].includes(e.key))return
 e.preventDefault()
 const line=code.value.slice(0,code.selectionStart).split('\n').pop()
 const text=e.key==='Tab'?'    ':'\n'+line.match(/^ */)[0]+(line.trimEnd().endsWith(':')?'    ':'')
 code.setRangeText(text,code.selectionStart,code.selectionEnd,'end');code.oninput()
}
$('reset').onclick=()=>{if(confirm('현재 문제의 작성 코드와 완료 표시를 초기화할까요?')){code.value=L.starter;code.oninput()}}
$('clear').onclick=()=>{if(confirm('현재 탭의 20차시 코드와 완료 기록을 모두 지울까요?')){sessionStorage.removeItem(key);state={};load()}}
$('save').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([code.value],{type:'text/plain;charset=utf-8'}))
 a.download='lesson-'+(i+1)+'.py';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
onhashchange=load;load()
function extras(){
 const [sample,output,question]=examples[i]
 $('lesson').insertAdjacentHTML('beforeend',detail('도입 실습 · '+esc(question),'<pre>'+esc(sample)+'</pre>'+detail('실행 결과 확인','<pre>'+esc(output)+'</pre>')+'아래 편집기에 직접 옮겨 볼 때는 solution 함수 안에 들여쓰기하고, 실행 기록의 마지막 단계에서 출력을 확인하세요. 도입 예제는 채점 대상이 아닙니다.'))
 $('review').insertAdjacentHTML('afterbegin',detail('그림으로 보는 모범 풀이 · 예시 1','위에서 아래로 따라가세요. 각 줄의 실행 직전까지 바뀐 값이 표시됩니다. 노란색은 조건이나 반복 등 블록의 시작, 초록색은 반환입니다.<img loading="lazy" style="display:block;width:100%;max-width:620px;margin:auto" src="flow'+(i+1)+'.svg" alt="모범 코드 실행 순서">'))
}

