onmessage=async ({data})=>{
 try{
  importScripts('vendor/pyodide.js')
  const py=await loadPyodide({indexURL:new URL('vendor/',location.href).href})
  const src=await (await fetch('engine.py')).text()
  py.globals.set('payload',JSON.stringify(data))
  postMessage('ready')
  postMessage(JSON.parse(py.runPython(src+'\nrun(payload)')))
 }catch(e){postMessage({error:String(e).slice(-600),steps:[],results:[],stdout:''})}
}
