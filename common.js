const connected=!!(LAB_URL&&LAB_KEY)
async function api(path,body,token){
 const headers={'Content-Type':'application/json',apikey:LAB_KEY}
 if(token)headers.Authorization='Bearer '+token
 const res=await fetch(LAB_URL.replace(/\/$/,'')+path,{method:'POST',headers,body:JSON.stringify(body),signal:AbortSignal.timeout(15000)})
 const data=await res.json()
 if(!res.ok)throw Error(data.message==='ROOM_INVALID'?'수업 코드를 확인하세요.':res.status===401?'인증이 만료되었거나 설정이 올바르지 않습니다.':'로그인 정보와 서버 설정을 확인하세요.')
 return data
}
const safe=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function downloadFile(s,type,name){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([s],{type}));a.download=name;a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
