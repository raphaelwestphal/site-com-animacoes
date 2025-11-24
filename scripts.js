const prevButton = document.getElementById('antes')
const nextButton = document.getElementById('depois')
const items = document.querySelectorAll('.item')
const pontos = document.querySelectorAll('.ponto')
const numero = document.querySelector('.numeros')
const carrosel = document.querySelector('.carrosel')

let ativo = 0;
const total = items.length
let timer;


function update(direction) {
    document.querySelector('.item.ativo').classList.remove('ativo')
    document.querySelector('.ponto.ativo').classList.remove('ativo')

    if(direction > 0) {
        ativo = ativo + 1

        if(ativo === total) {
            ativo = 0
        }
         
    } 
    else if(direction < 0 ) {
        ativo = ativo - 1

        if(ativo < 0)
            ativo = total -1
    }


    items[ativo].classList.add('ativo')
    pontos[ativo].classList.add('ativo')


    numero.textContent = String(ativo + 1).padStart(2, '0')



}

    clearInterval(timer)
    timer = setInterval(() => {
       update(1)
    }, 2000);


prevButton.addEventListener('click', function() {
    update(-1)
})

nextButton.addEventListener('click', function() {
    update(+1)
})