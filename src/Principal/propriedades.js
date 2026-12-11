// <componentes>
export class Componentes {
  constructor(raiz, ausentes = []) {
    this.$partes = Object.create(null);
    this.carregar_arquivo(raiz, ausentes);
    this.carregar_nome(raiz, ausentes);
    this.carregar_novo(raiz, ausentes);
    this.carregar_salvar(raiz, ausentes);
    this.carregar_texto(raiz, ausentes);
    this.carregar_estado(raiz, ausentes);
    this.carregar_consultarGithub(raiz, ausentes);
  }

  carregar_arquivo(raiz, ausentes) {
    const elemento = raiz.getElementById("arquivo");
    this["arquivo"] = elemento;
    if (!elemento) ausentes.push("arquivo");
  }

  carregar_nome(raiz, ausentes) {
    const elemento = raiz.getElementById("nome");
    this["nome"] = elemento;
    if (!elemento) ausentes.push("nome");
    const container = raiz.getElementById("nome-campo");
    const input = container?.querySelector('[data-parte="input"]');
    const label = container?.querySelector('[data-parte="label"]');
    const mensagem = container?.querySelector('[data-parte="mensagem"]');
    this.$partes["nome"] = {container, input, label, mensagem};
    if (!container) ausentes.push("nome.container");
    if (!input) ausentes.push("nome.input");
    if (!label) ausentes.push("nome.label");
    if (!mensagem) ausentes.push("nome.mensagem");
  }

  carregar_novo(raiz, ausentes) {
    const elemento = raiz.getElementById("novo");
    this["novo"] = elemento;
    if (!elemento) ausentes.push("novo");
  }

  carregar_salvar(raiz, ausentes) {
    const elemento = raiz.getElementById("salvar");
    this["salvar"] = elemento;
    if (!elemento) ausentes.push("salvar");
  }

  carregar_texto(raiz, ausentes) {
    const elemento = raiz.getElementById("texto");
    this["texto"] = elemento;
    if (!elemento) ausentes.push("texto");
  }

  carregar_estado(raiz, ausentes) {
    const elemento = raiz.getElementById("estado");
    this["estado"] = elemento;
    if (!elemento) ausentes.push("estado");
  }

  carregar_consultarGithub(raiz, ausentes) {
    const elemento = raiz.getElementById("consultarGithub");
    this["consultarGithub"] = elemento;
    if (!elemento) ausentes.push("consultarGithub");
  }


  static async carregar(raiz) {
    if (raiz.readyState === "loading") {
      await new Promise(resolve => raiz.addEventListener("DOMContentLoaded", resolve, {once: true}));
    }
    const ausentes = [];
    const componentes = new Componentes(raiz, ausentes);
    if (ausentes.length) console.warn("Componentes ausentes após carregar o formulário:", ausentes);
    return componentes;
  }
}
// </componentes>
