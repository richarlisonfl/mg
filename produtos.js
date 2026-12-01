const formatarPreco = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});

/* Estrutura: containers e templates definidos em produtos.html. */
const gradeCategorias = document.querySelector(".grid-categorias");
const catalogo = document.querySelector(".catalogo-categorias");
const templateCategoria = document.querySelector("#templateCategoria");
const templateBanner = document.querySelector("#templateBannerCategoria");
const templateColecao = document.querySelector("#templateColecao");
const templateProduto = document.querySelector("#templateItemCatalogo");

function renderizarCategoria(categoria) {
    const atalho = templateCategoria.content.cloneNode(true);
    const linkCategoria = atalho.querySelector("a");

    linkCategoria.href = `#colecao-${categoria.id}`;
    atalho.querySelector("img").src = categoria.imagemCategoria;
    atalho.querySelector("img").alt = categoria.nome;
    atalho.querySelector("h2").textContent = categoria.nome;
    atalho.querySelector("p").textContent =
        `A partir de ${formatarPreco.format(categoria.precoInicial)}`;
    gradeCategorias.append(atalho);

    const banner = templateBanner.content.cloneNode(true);
    const secaoBanner = banner.querySelector("section");

    secaoBanner.id = `colecao-${categoria.id}`;
    banner.querySelector("h2").textContent = categoria.nome;
    banner.querySelector(".descricao-banner").textContent = categoria.descricaoBanner;
    banner.querySelector("a").href = `#itens-${categoria.id}`;
    banner.querySelector("img").src = categoria.imagemBanner;
    banner.querySelector("img").alt = `Coleção de ${categoria.nome} Mangata Gallo`;

    const colecao = templateColecao.content.cloneNode(true);
    const secaoColecao = colecao.querySelector("section");

    secaoColecao.id = `itens-${categoria.id}`;
    colecao.querySelector("h2").textContent = `${categoria.nome} em destaque`;
    colecao.querySelector(".grade-itens").dataset.categoria = categoria.id;

    catalogo.append(banner, colecao);
}

function renderizarProduto(produto) {
    const cartao = templateProduto.content.cloneNode(true);
    const precoAVista = formatarPreco.format(produto.precoAvista);
    const valorParcela = formatarPreco.format(produto.valorParcela);

    cartao.querySelector("img").src = produto.imagem;
    cartao.querySelector("img").alt = produto.nome;
    cartao.querySelector("h3").textContent = produto.nome;
    cartao.querySelector(".item-descricao").textContent = produto.descricao;
    cartao.querySelector(".precoavista").textContent = precoAVista;
    cartao.querySelector(".quantidade-parcelas").textContent = produto.quantidadeParcelas;
    cartao.querySelector(".preco-parcela").textContent = valorParcela;

    const grade = document.querySelector(
        `.grade-itens[data-categoria="${produto.categoria}"]`
    );
    grade.append(cartao);
}

/* Dados: produtos.json fornece as categorias e os produtos para preencher a estrutura. */
fetch("produtos.json")
    .then((resposta) => resposta.json())
    .then((dados) => {
        dados.categorias.forEach(renderizarCategoria);
        dados.produtos.forEach(renderizarProduto);

        if (window.location.hash) {
            const destino = document.getElementById(window.location.hash.slice(1));

            if (destino) {
                destino.scrollIntoView();
            }
        }
    });
