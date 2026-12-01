const moeda = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});

const atalhos = document.querySelector(".atalhos");
const t_categoria = document.querySelector("#t_categoria");

const catalogo = document.querySelector(".catalogo");
const t_destaque = document.querySelector("#t_destaque");
const t_colecao = document.querySelector("#t_colecao");
const t_produto = document.querySelector("#t_produto");

function montar(dados) {
    const atalho = t_categoria.content.cloneNode(true);
    const link = atalho.querySelector("a");
    /* template categoria */
    link.href = `#colecao-${dados.id}`;
    atalho.querySelector("img").src = dados.imagemCategoria;
    atalho.querySelector("img").alt = dados.nome;
    atalho.querySelector("h2").textContent = dados.nome;
    atalho.querySelector("p").textContent =
        `A partir de ${moeda.format(dados.precoInicial)}`;
    atalhos.append(atalho);

    const destaque = t_destaque.content.cloneNode(true);

    destaque.querySelector("section").id = `colecao-${dados.id}`;
    destaque.querySelector("h2").textContent = dados.nome;
    destaque.querySelector(".resumo").textContent = dados.descricaoBanner;
    destaque.querySelector("a").href = `#itens-${dados.id}`;
    destaque.querySelector("img").src = dados.imagemBanner;
    destaque.querySelector("img").alt = `Coleção de ${dados.nome} Mangata Gallo`;

    const colecao = t_colecao.content.cloneNode(true);

    colecao.querySelector("section").id = `itens-${dados.id}`;
    colecao.querySelector("h2").textContent = `${dados.nome} em destaque`;
    colecao.querySelector(".itens").dataset.categoria = dados.id;

    catalogo.append(destaque, colecao);
}

function produto(dados) {
    const cartao = t_produto.content.cloneNode(true);
    const avista = moeda.format(dados.precoAvista);
    const parcela = moeda.format(dados.valorParcela);

    cartao.querySelector("img").src = dados.imagem;
    cartao.querySelector("img").alt = dados.nome;
    cartao.querySelector("h3").textContent = dados.nome;
    cartao.querySelector(".descricao").textContent = dados.descricao;
    cartao.querySelector(".avista").textContent = avista;
    cartao.querySelector(".parcelas").textContent = dados.quantidadeParcelas;
    cartao.querySelector(".parcela").textContent = parcela;

    const grade = document.querySelector(
        `.itens[data-categoria="${dados.categoria}"]`
    );
    grade.append(cartao);
}

fetch("produtos.json")
    .then((resposta) => resposta.json())
    .then((dados) => {
        dados.categorias.forEach(montar);
        dados.produtos.forEach(produto);

        if (window.location.hash) {
            const destino = document.getElementById(window.location.hash.slice(1));

            if (destino) {
                destino.scrollIntoView();
            }
        }
    });
