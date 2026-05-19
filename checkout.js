document.addEventListener("DOMContentLoaded", () => {
  carregarResumo()

  const tipoEntregaEl = document.getElementById("tipoEntrega")
  const enderecoBox = document.getElementById("enderecoBox")
  const camposEndereco = ["rua", "numero", "bairro", "cidade", "cep"]

  enderecoBox.style.display = "none"

  tipoEntregaEl.addEventListener("change", () => {
    if (tipoEntregaEl.value === "entrega") {
      enderecoBox.style.display = "block"
      camposEndereco.forEach(id => {
        document.getElementById(id).required = true
      })
    } else {
      enderecoBox.style.display = "none"
      camposEndereco.forEach(id => {
        const campo = document.getElementById(id)
        campo.required = false
        campo.value = ""
      })
    }
  })
})

/* ===== RESUMO DO CARRINHO ===== */
function carregarResumo() {
  const resumoItens = document.getElementById("resumo-itens")
  const resumoTotal = document.getElementById("resumo-total")

  if (!resumoItens || !resumoTotal) return

  const carrinho = JSON.parse(localStorage.getItem("cart")) || []

  let total = 0
  resumoItens.innerHTML = ""

  carrinho.forEach(item => {
    const price = Number(item.price) || 0
    total += price

    resumoItens.innerHTML += `
      <div class="item-resumo">
        <span>${item.name}</span>
        <span>R$ ${price.toFixed(2)}</span>
      </div>
    `
  })

  resumoTotal.innerText = total.toFixed(2)
}

/* ===== SUBMIT DO FORMULÁRIO ===== */
document.getElementById("checkoutForm").addEventListener("submit", function (e) {
  e.preventDefault()

  const carrinho = JSON.parse(localStorage.getItem("cart")) || []

  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio.")
    return
  }

  const tipoEntrega = document.getElementById("tipoEntrega").value

  if (tipoEntrega === "entrega") {
    const rua = document.getElementById("rua").value
    if (!rua) {
      alert("Preencha o endereço para entrega.")
      return
    }
  }

  let listaProdutos = ""
  let total = 0

  carrinho.forEach((item, index) => {
    const price = Number(item.price) || 0
    listaProdutos += `${index + 1}. ${item.name} - R$ ${price.toFixed(2)}\n`
    total += price
  })

  const nome = document.getElementById("nome").value
  const telefone = document.getElementById("telefone").value
  const email = document.getElementById("email").value
  const pagamento = document.getElementById("pagamento").value

  let mensagem = 
`🛍️ *NOVO PEDIDO – NÚBIA D’LUXE*

👤 Nome: ${nome}
📞 WhatsApp: ${telefone}
📧 E-mail: ${email}

📦 *Produtos:*
${listaProdutos}

💰 *TOTAL:* R$ ${total.toFixed(2)}
💳 Pagamento: ${pagamento}`;


  if (tipoEntrega === "entrega") {
    mensagem += `
🚚 *ENTREGA*
📍 Endereço:
    🏠RUA: ${document.getElementById("rua").value},
    🔢NÚMERO: ${document.getElementById("numero").value}
    🏘️BAIRRO: ${document.getElementById("bairro").value}  
    🌆CIDADE: ${document.getElementById("cidade").value}
    📮CEP: ${document.getElementById("cep").value}
      `
  } else {
    mensagem += `
🏬 *RETIRADA NO LOCAL*
`
  }

  const numeroWhatsApp = "5577988313761"
  const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`

  const pedidos = JSON.parse(localStorage.getItem("pedidos")) || []

  pedidos.push({
    nome,
    telefone,
    email,
    total,
    pagamento,
    tipoEntrega,
    data: new Date().toLocaleString()
  })

  localStorage.setItem("pedidos", JSON.stringify(pedidos))
  window.open(url, "_blank")
  localStorage.removeItem("cart")

  alert("Pedido enviado com sucesso!")
})
