function buscarCep() {
    const cep = document.getElementById('cep').value.replace(/\D/g, '');
    const resultado = document.getElementById('resultado');

    if (cep === "" || cep.length !== 8) {
        resultado.innerHTML = "<p class='error'>Por favor, digite um CEP válido com 8 números.</p>";
        return;
    }

    const url = `https://viacep.com.br/ws/${cep}/json/`;

    fetch(url)
        .then(response => {
            if (!response.ok) throw new Error("Erro na requisição");
            return response.json();
        })
        .then(data => {
            if (data.erro) {
                resultado.innerHTML = "<p class='error'>CEP não encontrado.</p>";
                return;
            }

            resultado.innerHTML = `
                <p><strong>Logradouro:</strong> ${data.logradouro}</p>
                <p><strong>Bairro:</strong> ${data.bairro}</p>
                <p><strong>Cidade:</strong> ${data.localidade}</p>
                <p><strong>Estado:</strong> ${data.uf}</p>
                <p><strong>CEP:</strong> ${data.cep}</p>
            `;
        })
        .catch(error => {
            resultado.innerHTML = `<p class='error'>Erro ao buscar o CEP: ${error}</p>`;
        });
}