const gate=$('gate')
let user=JSON.parse(sessionStorage.getItem('lab-user')||'null')
let rows=JSON.parse(sessionStorage.getItem('lab-rows')||'{}')
let pending=0
function identify(){
 $('identity').textContent=user.sid+'　'+user.student
 $('sync').textContent=connected?'수업 연결됨 · 전체 채점 시 전송':'파일 제출 모드 · 결과 파일을 선생님께 제출하세요.'
}
async function send(who,lesson,passed){
 return api('/rest/v1/rpc/lab_submit',{room_code:who.room,student_no:who.sid,student_name:who.student,unit_no:lesson,points:passed})
}
$('roomLabel').hidden=!connected
$('room').required=connected
$('notice').textContent=connected?'학번·이름·입장 시각과 차시별 전체 채점 결과를 교사에게 전송합니다. 코드는 전송하지 않습니다.':'파일 제출 모드입니다. 자동 전송되지 않으니 결과 파일을 선생님께 제출하세요.'
gate.oncancel=e=>e.preventDefault()
if(user)identify();else gate.showModal()
$('join').onsubmit=async e=>{
 e.preventDefault()
 const who={sid:$('sid').value.trim(),student:$('student').value.trim(),room:$('room').value.trim().toUpperCase()}
 if(!/^[가-힣A-Za-z][가-힣A-Za-z .-]{0,29}$/.test(who.student))return $('notice').textContent='이름을 확인하세요. 한글 또는 영문으로 시작하세요.'
 e.submitter.disabled=true
 try{
  if(connected)await send(who,0,0)
  user=who;sessionStorage.setItem('lab-user',JSON.stringify(user));identify();gate.close()
 }catch(err){$('notice').textContent='입장 실패 · '+err.message}finally{e.submitter.disabled=false}
}
let queue=Promise.resolve()
function submitGrade(unit,passed,amount){
 if(!user)return
 const old=rows[unit]
 rows[unit]={sid:user.sid,student:user.student,lesson:unit,passed,amount,best:Math.max(old?.best||0,passed),attempts:(old?.attempts||0)+1,updated:new Date().toISOString()}
 sessionStorage.setItem('lab-rows',JSON.stringify(rows))
 if(!connected)return
 pending++
 $('sync').textContent='결과 전송 중…'
 queue=queue.then(async()=>{
  try{await send(user,unit,passed);$('sync').textContent=unit+'차시 결과 전송 완료 ✓'}
  catch{sessionStorage.setItem('lab-fail','1')}
  finally{pending--;if(sessionStorage.getItem('lab-fail'))$('sync').textContent='전송 누락 가능 · 인터넷을 확인하고 결과 파일도 제출하세요.'}
 })
}
$('export').onclick=()=>downloadFile(JSON.stringify({version:1,rows:Object.values(rows)}),'application/json','progress-'+user.sid+'.json')
$('logout').onclick=()=>{
 if(pending)return alert('전송이 끝난 뒤 나가세요.')
 if(!confirm('이 탭의 코드와 기록을 지우고 나갈까요? 필요한 파일을 먼저 저장하세요.'))return
 for(const k of [key,'lab-user','lab-rows','lab-fail'])sessionStorage.removeItem(k)
 location.reload()
}
$('clear').onclick=$('logout').onclick
