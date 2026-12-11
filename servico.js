const base = location.protocol === 'https:' ? location.origin : 'http://127.0.0.1:8000';
const root = base + '/api/apps/service-workspace.files/';
export async function request(route, path, body) {
  if(location.href==='about:srcdoc' && parent!==window){
    return new Promise((resolve,reject)=>{
      const channel=new MessageChannel();
      const timer=setTimeout(()=>{channel.port1.close();reject(Error('O Estúdio não respondeu.'));},15000);
      channel.port1.onmessage=({data})=>{
        clearTimeout(timer);channel.port1.close();
        if(data.error)reject(Error(data.error));else resolve(data.value);
      };
      parent.postMessage({type:'studio:documento',route,path,body},'*',[channel.port2]);
    });
  }
  const url = new URL(route, root);
  if (path) url.searchParams.set('path', path);
  const options = {credentials:'include',cache:'no-store'};
  if (body) Object.assign(options,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  const response = await fetch(url, options);
  if (!response.ok) throw Error(response.status === 409 ? 'O documento mudou ou o nome já existe.' : 'Falha ao acessar Documentos ('+response.status+').');
  return response.json();
}
