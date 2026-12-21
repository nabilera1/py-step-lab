const $=id=>document.getElementById(id)
let token='',data=[],shown=[],busy=false,selected='',restoring=false
const stamp=t=>new Date(t).toLocaleString('ko-KR',{timeZone:'Asia/Seoul'})
$('login').hidden=!connected
$('message').textContent=connected?'교사 로그인 후 30초마다 갱신됩니다.':'파일 제출 모드 · 여러 학생의 JSON 파일을 선택하세요. 이 화면을 닫으면 불러온 데이터가 사라집니다.'
lessons.forEach((l,j)=>$('filter').add(new Option((j+1)+' · '+l.title,j+1)))
$('exit').onclick=()=>location.reload()
$('login').onsubmit=async e=>{
 e.preventDefault()
 const [email,password]=e.target.elements
 try{
  const auth=await api('/auth/v1/token?grant_type=password',{email:email.value,password:password.value})
  token=auth.access_token;password.value='';await refresh()
 }catch{$('message').textContent='로그인 실패 · 이메일과 비밀번호를 확인하세요.'}
}
async function refresh(){
 if(!token||busy)return
 busy=true
 try{
  const result=await api('/rest/v1/rpc/lab_report',{},token)
  data=result.rows
  $('pin').textContent='수업 코드　'+result.room
  $('refresh').hidden=false
  $('login').hidden=$('upload').hidden=true
  $('message').textContent='최근 갱신 '+stamp(Date.now())+' · 30초마다 갱신'
  render()
  const k=shown.findIndex(g=>g.sid+' '+g.name===selected)
  if(k>=0){restoring=true;$('matrix').querySelectorAll('button')[k].click();restoring=false}
 }catch{
  token='';$('login').hidden=false;$('message').textContent='갱신 실패 · 교사 권한과 연결을 확인하고 다시 로그인하세요.'
 }finally{busy=false}
}
$('refresh').onclick=refresh
setInterval(()=>{if(!document.hidden)refresh()},30000)
$('files').onchange=async e=>{
 let bad=0
 for(const file of e.target.files){
  try{
   const x=JSON.parse(await file.text())
   if(x.version!==1||!Array.isArray(x.rows)||!x.rows.every(r=>typeof r.sid==='string'&&/^\d{1,12}$/.test(r.sid)&&typeof r.student==='string'&&/^[가-힣A-Za-z][가-힣A-Za-z .-]{0,29}$/.test(r.student)&&Number.isInteger(r.lesson)&&r.lesson>=1&&r.lesson<=20&&[r.passed,r.amount,r.best,r.attempts].every(Number.isInteger)&&r.amount===lessons[r.lesson-1].cases.length+2&&r.passed>=0&&r.passed<=r.best&&r.best<=r.amount&&r.attempts>0&&Number.isFinite(Date.parse(r.updated))))throw Error()
   data.push(...x.rows)
  }catch{bad++}
 }
 $('message').textContent='파일 모드 · 불러오지 못한 파일 '+bad+'개 · 중복 차시는 최신 파일 기록을 표시합니다.'
 render();e.target.value=''
}
function render(){
 const groups=new Map()
 for(const r of data){
  const key=r.sid+' '+r.student
  if(!groups.has(key))groups.set(key,{sid:r.sid,name:r.student,units:{},last:r.updated})
  const g=groups.get(key)
  if(Date.parse(r.updated)>Date.parse(g.last))g.last=r.updated
  if(r.lesson&&(!g.units[r.lesson]||Date.parse(r.updated)>=Date.parse(g.units[r.lesson].updated)))g.units[r.lesson]=r
 }
 const unit=+$('filter').value,nums=unit?[unit]:lessons.map((_,j)=>j+1)
 const all=[...groups.values()]
 for(const g of all)g.done=Object.values(g.units).filter(r=>r.best===r.amount).length
 shown=all.filter(g=>(g.sid+' '+g.name).includes($('find').value.trim())&&(!$('incomplete').checked||nums.some(j=>!g.units[j]||g.units[j].best<g.units[j].amount))).sort((a,b)=>a.sid.localeCompare(b.sid,'ko',{numeric:true}))
 const total=shown.reduce((s,g)=>s+g.done,0)
 $('stats').innerHTML=[['조회 학생',shown.length+'명'],['평균 진도',Math.round(total*5/(shown.length||1))+'%'],['20차시 완주',shown.filter(g=>g.done===20).length+'명'],['채점 시도',shown.reduce((s,g)=>s+Object.values(g.units).reduce((a,r)=>a+r.attempts,0),0)+'회']].map(([label,value])=>'<section>'+label+'<h2>'+value+'</h2></section>').join('')
 $('matrix').innerHTML=shown.length?'<table><tr><th>학번 · 이름</th><th>완료</th>'+nums.map(j=>'<th>'+j+'</th>').join('')+'<th>최근 활동</th></tr>'+shown.map((g,k)=>'<tr><td><button data-k="'+k+'">'+safe(g.sid+' '+g.name)+'</button></td><td>'+g.done+'/20</td>'+nums.map(j=>{
  const r=g.units[j];return r?'<td class="'+(r.best===r.amount?'pass':'retry')+'">'+r.best+'/'+r.amount+'</td>':'<td>·</td>'
 }).join('')+'<td>'+stamp(g.last)+'</td></tr>').join('')+'</table>':'표시할 학생이 없습니다.'
 $('detail').hidden=true
 $('matrix').querySelectorAll('button').forEach(b=>b.closest('tr').onclick=()=>{
  const g=shown[b.dataset.k];selected=g.sid+' '+g.name
  $('detail').innerHTML='<h2>'+safe(g.sid+' '+g.name)+'</h2><table><tr><th>차시</th><th>최근</th><th>최고</th><th>시도</th><th>채점 일시</th></tr>'+lessons.map((l,j)=>{
   const r=g.units[j+1]
   return '<tr><td>'+(j+1)+' '+l.title+'</td>'+(r?'<td>'+r.passed+'/'+r.amount+'</td><td>'+r.best+'/'+r.amount+'</td><td>'+r.attempts+'</td><td>'+stamp(r.updated)+'</td>':'<td colspan="4">미채점</td>')+'</tr>'
  }).join('')+'</table>'
  $('detail').hidden=false;if(!restoring)$('detail').scrollIntoView({block:'start'})
 })
}
for(const id of ['filter','find','incomplete'])$(id).oninput=render
$('csv').onclick=()=>{
 const rows=[['학번','이름','완료 차시','차시','제목','최근 통과','최고 통과','전체','시도','최근 채점']]
 for(const g of shown)lessons.forEach((l,j)=>{
  const r=g.units[j+1]
  if(!$('filter').selectedIndex||+$('filter').value===j+1)rows.push([g.sid,g.name,g.done,j+1,l.title,r?.passed??'',r?.best??'',l.cases.length+2,r?.attempts||0,r?stamp(r.updated):''])
 })
 downloadFile('\ufeff'+rows.map(a=>a.map(x=>'"'+x+'"').join(',')).join('\r\n'),'text/csv','py-step-progress.csv')
}
render()
