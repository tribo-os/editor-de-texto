import {request} from './servico.js';
export function iniciar(c) {
  let revision=null,dirty=false;
  const status=text=>{c.estado.textContent=text};
  const run=action=>async()=>{
    const main=document.querySelector('main');
    if(main.inert)return;
    main.inert=true;
    try{await action()}catch(error){status(error.message)}finally{main.inert=false}
  };
  async function listar(){
    const rows=await request('pastas','Documents');
    c.arquivo.replaceChildren(new Option('Abrir documento…',''));
    for(const file of rows.filter(f=>f.type==='file' && /\.txt$/i.test(f.name)).sort((a,b)=>a.name.localeCompare(b.name)))
      c.arquivo.add(new Option(file.name,file.path));
    c.arquivo.value=revision?.path || '';
  }
  const altered=()=>{dirty=true;status('Alterações por salvar')};
  c.texto.oninput=c.nome.oninput=altered;
  c.novo.onclick=()=>{
    if(dirty){status('Salve as alterações antes de criar outro documento.');return}
    revision=null;c.texto.value='';c.nome.value='';c.arquivo.value='';status('Novo documento');c.nome.focus();
  };
  c.arquivo.onchange=run(async()=>{
    const path=c.arquivo.value;c.arquivo.value=revision?.path||'';
    if(!path)return;
    if(dirty){status('Salve as alterações antes de abrir outro documento.');return}
    const item=await request('item',path);
    const result=await request('conteudo',path);
    if(typeof result.content!=='string'||result.src)throw Error('Este arquivo não contém texto.');
    revision=item;c.nome.value=item.name;c.texto.value=result.content;c.arquivo.value=path;status('Aberto em Documentos');
  });
  c.salvar.onclick=run(async()=>{
    let name=c.nome.value.trim();
    if(!name||name.startsWith('.')||/[\\/\x00-\x1f]/.test(name))throw Error('Informe um nome válido para o documento.');
    if(!/\.txt$/i.test(name))name+='.txt';
    const path='Documents/'+name,content=c.texto.value;
    if(new TextEncoder().encode(content).length>3145728)throw Error('O limite por documento é 3 MiB.');
    if(revision?.path===path)await request('edit',null,{path,content,expected_size:revision.size,expected_mtime:revision.mtime});
    else await request('operacoes',null,{action:'create',path:'Documents',name,content});
    revision=await request('item',path);dirty=false;c.nome.value=name;
    await listar();status('Salvo em Documentos · '+name);
  });
  document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){e.preventDefault();c.salvar.click()}});
  c.consultarGithub.onclick=run(async()=>{
    status('Consultando o GitHub…');
    const base=location.protocol==='https:' ? location.origin : 'http://127.0.0.1:8000';
    const response=await fetch(base+'/api/apps/service-text.editor/github/versao',{cache:'no-store',credentials:'include'});
    if(!response.ok)throw Error('Consulta ao GitHub indisponível ('+response.status+').');
    const result=await response.json();
    status(result.repository+' · '+result.version+' · '+result.commit.slice(0,7)+' · PyGithub '+result.client);
  });
  // <novos eventos>
  c.estado.setAttribute('role','status');run(listar)();
}
