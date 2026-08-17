function verificaridade(){

    const inputIdade = document.getElementById('Idade')
    const telaMensagem = document.getElementById('tela-mensagem')

    let idade = Number(inputIdade.value)
    
    if(idade == "" || idade < 0){
        telaMensagem.innerHTML = 'Error! Por favor, digite uma idade válida.'
        telaMensagem.style = 'background; orange'
    }

    else if(idade >= 18){
        console.log("Acesso Permitido! Seja bem-vindo(a).")
        telaMensagem.style = 'background: green'
    }

    else{
        console.log('Acesso negado! Exclusivo para maiores de 18.')        
        telaMensagem.style = 'background: red'
    }
    
}