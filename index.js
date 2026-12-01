const gradeColecoes = document.querySelector(".produtos");
const templateColecaoIndex = document.querySelector("#templateColecaoIndex");
const listaPromocoes = document.querySelector(".promocoes");
const templatePromocao = document.querySelector("#templatePromocao");
const formatarPreco = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});

function renderizarPromocao(promocao) {
    const card = templatePromocao.content.cloneNode(true);
    const imagem = card.querySelector(".promo-foto img");
    const precoAntigo = card.querySelector(".promo-preco-antigo");
    const desconto = card.querySelector(".promo-desconto");
    const percentualDesconto = promocao.precoOriginal > promocao.precoPromocional
        ? Math.round(
            ((promocao.precoOriginal - promocao.precoPromocional)
                / promocao.precoOriginal) * 100
        )
        : 0;

    imagem.src = promocao.imagem;
    imagem.alt = promocao.textoAlternativo;
    card.querySelector(".promo-kicker").textContent = promocao.chamada;
    card.querySelector(".promo-header h2").textContent = promocao.titulo;
    card.querySelector(".promo-introducao").textContent = promocao.introducao;
    card.querySelector(".promo-etiqueta").textContent = promocao.etiqueta;
    card.querySelector(".promo-produto h3").textContent = promocao.nome;
    card.querySelector(".promo-descricao").textContent = promocao.descricao;
    precoAntigo.textContent = formatarPreco.format(promocao.precoOriginal);
    card.querySelector(".promo-preco").textContent =
        formatarPreco.format(promocao.precoPromocional);
    card.querySelector(".promo-cta > span").textContent = promocao.textoBotao;
    card.querySelector(".promo-cta").href = promocao.link;

    if (percentualDesconto > 0) {
        desconto.textContent = `-${percentualDesconto}% OFF`;
    } else {
        desconto.hidden = true;
        precoAntigo.hidden = true;
    }

    listaPromocoes.append(card);
}

function renderizarColecao(categoria) {
    const card = templateColecaoIndex.content.cloneNode(true);
    const link = card.querySelector("a");

    link.href = `produtos.html#colecao-${categoria.id}`;
    card.querySelector("img").src = categoria.imagemBanner;
    card.querySelector("img").alt = `Coleção de ${categoria.nome} Mangata Gallo`;
    card.querySelector("h3").textContent = categoria.nome;
    card.querySelector("p").textContent = categoria.descricaoBanner;

    gradeColecoes.append(card);
}

fetch("produtos.json")
    .then((resposta) => {
        if (!resposta.ok) {
            throw new Error(`Falha ao carregar produtos.json: ${resposta.status}`);
        }

        return resposta.json();
    })
    .then((dados) => {
        dados.categorias.forEach(renderizarColecao);
        dados.promocoes.forEach(renderizarPromocao);
    })
    .catch((erro) => {
        console.error("Erro ao carregar dados da página inicial:", erro);
    });
