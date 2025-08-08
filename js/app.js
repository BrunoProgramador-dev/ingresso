function comprar () {
    let quantidade = parseInt(document.getElementById('qtd').value);
    let ingresso = document.getElementById('tipo-ingresso').value;
    
    let pista = document.getElementById(`qtd-pista`);
    let pistaNumero = parseInt(pista.textContent);
    let superior = document.getElementById(`qtd-superior`);
    let superiorNumero = parseInt(superior.textContent);
    let inferior = document.getElementById(`qtd-inferior`);
    let inferiorNumero = parseInt(inferior.textContent);
    
    
    if (ingresso === 'pista' && quantidade > pistaNumero 
        || ingresso === 'inferior' && quantidade > inferiorNumero 
        || ingresso === 'superior' && quantidade > superiorNumero) {
        alert('Não foi possível fazer a compra dos ingressos. Não há ingresso suficiente ou estão esgotados.')
        apagaCampoQuantidade();
        return;
    } else if (isNaN(quantidade) || quantidade === 0) {
        alert('A quantidade precisa ser um número e maior que 0.');
        apagaCampoQuantidade();
        return;
    } 
    
    if(confirm(`Você realmente deseja comprar ${quantidade} ingressos para ${ingresso}?`)) {
        if (ingresso === 'pista') {
            pistaNumero = pistaNumero - quantidade;
            console.log(pistaNumero);
            pista.innerHTML = pistaNumero;                  
    } else if (ingresso === 'inferior') {
            inferiorNumero = inferiorNumero - quantidade;
            console.log(inferiorNumero);
            inferior.innerHTML = inferiorNumero;            
    } else if (ingresso === 'superior') {
            superiorNumero = superiorNumero - quantidade;
            console.log(superiorNumero);
        superior.innerHTML = superiorNumero;
    }
    apagaCampoQuantidade();
}
}

function apagaCampoQuantidade () {
        document.getElementById('qtd').value = '';
    }


