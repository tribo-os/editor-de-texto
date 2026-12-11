const base = location.protocol === 'https:' ? location.origin : 'http://127.0.0.1:8000';
const root = base + '/api/apps/service-workspace.files/';
export async function request(route, path, body) {
  const url = new URL(route, root);
  if (path) url.searchParams.set('path', path);
  const options = {credentials:'include',cache:'no-store'};
  if (body) Object.assign(options,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  const response = await fetch(url, options);
  if (!response.ok) throw Error(response.status === 409 ? 'O documento mudou ou o nome já existe.' : 'Falha ao acessar Documentos ('+response.status+').');
  return response.json();
}
