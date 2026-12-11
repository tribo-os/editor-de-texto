import {Componentes} from './propriedades.js';
import {iniciar} from './eventos.js';
const style=document.createElement('style');
style.textContent=`
body{padding:0}main{height:100vh;padding:.8rem;display:grid;grid-template-columns:minmax(9rem,1fr) minmax(8rem,1fr) auto auto;grid-template-rows:auto minmax(4rem,1fr) auto auto;gap:.55rem}
main>section[id]{grid-area:auto!important;padding:0}main>section:nth-child(5){grid-column:1/-1!important}main>section:has(#consultarGithub){grid-column:1/-1!important}main>section:has(#estado){grid-column:1/-1!important;color:var(--paje-color-text-muted);font-size:.85rem}
select,input,button,textarea{box-sizing:border-box;font:inherit;color:inherit;background:var(--paje-color-surface);border:1px solid var(--paje-color-border);border-radius:var(--paje-radius-md);padding:.55rem}
select,.campo,input{width:100%}.campo{height:100%}.campo label{font-size:.85rem}button{cursor:pointer}textarea{width:100%;height:100%;resize:none;padding:1rem;line-height:1.6}
@media(max-width:580px){main{grid-template-columns:1fr 1fr;grid-template-rows:auto auto minmax(4rem,1fr) auto}button{width:100%}}
`;
document.head.append(style);
iniciar(await Componentes.carregar(document));
