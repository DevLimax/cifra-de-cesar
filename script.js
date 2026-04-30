(function() {
    // Seletor
    const alfabeto = [
    'A', 'B', 'C', 'D', 'E', 'F', 'G',
    'H', 'I', 'J', 'K', 'L', 'M', 'N',
    'O', 'P', 'Q', 'R', 'S', 'T', 'U',
    'V', 'W', 'X', 'Y', 'Z'
    ];

    function adicionarOpcoesNoSeletor() {
        const seletor = document.querySelector('#deslocamento');
        alfabeto.forEach(inicial => {
            const optionEl = document.createElement('option');
            optionEl.value = inicial.toLowerCase();
            optionEl.text = inicial;
            seletor.appendChild(optionEl);
        })
    };

    function gerarListaAlfabetoComValorInicial(idxInicial, idxFinal) {
        const primeiraParte = [...alfabeto.slice(idxInicial)];
        const segundaParte = [...alfabeto.slice(0, idxFinal + 1)];
        return [...primeiraParte, ...segundaParte];
    };

    function obterIndiceDaPrimeiraEUltimaLetra() {
        const seletor = document.querySelector('#deslocamento');
        const idx_letraInicial = alfabeto.indexOf(seletor.value.toUpperCase());
        const idx_ultimaLetra = idx_letraInicial - 1;
        return [idx_letraInicial, idx_ultimaLetra];
    }

    // Logica da cifra

    function respostaVazia() {
        const resposta = document.querySelector('#resposta');
        if (resposta.innerHTML) {
            resposta.classList.remove('invisivel');
        }

        if (resposta.innerHTML === '') {
            resposta.classList.add('invisivel')
        }
    }

    function cifrarTexto() {
        const texto = document.querySelector('#para-criptografar');
        const botao = document.querySelector('#botao');

        botao.addEventListener('click', e => {
            const valorTexto = texto.value;
            const textoEmLetras = valorTexto.split('');

            let idxInicial;
            let idxFinal;
            const indices = obterIndiceDaPrimeiraEUltimaLetra();
            idxInicial = indices[0];
            idxFinal = indices[1];
        
            const novaLista = gerarListaAlfabetoComValorInicial(idxInicial, idxFinal);

            const textoCifrado = textoEmLetras.map(letra => {
                const idxLetra = alfabeto.indexOf(letra.toUpperCase());
                if (letra === ' ') {
                    return letra;
                }

                const novaLetra = novaLista[idxLetra]
                return novaLetra ?? letra;
            })

            const resposta = document.querySelector('#resposta');
            resposta.innerHTML = textoCifrado.join('');
            respostaVazia();
        });
    }

    adicionarOpcoesNoSeletor();
    cifrarTexto();
}) ();


