class Carro {
    constructor (modelo, marca, cor, ano_lancamento, velocidade){
        this.modelo = modelo;
        this.marca = marca;
        this.cor = cor;
        this.ano_lancamento = ano_lancamento;
        this.velocidade = velocidade
    }
    apresentar(){
    console.log (`O carro do modelo ${this.modelo}, da marca ${this.marca} e da cor ${this.cor}, foi lancado no ano de ${this.ano_lancamento} e possui a velocidade de ${this.velocidade} Km`)
    }
    acelerar(valor){
        this.velocidade += valor
        console.log(`O carro ${this.modelo} foi acelerado para a velocidade de ${this.velocidade} Km/h`)
    }
    frear(valor){
        this.velocidade -= valor
        if(this.velocidade < 0) this.velocidade = 0
        console.log(`A velocidade do carro ${this.modelo} caiu para ${this.velocidade} Km/h`)
    }
}

const obj1 = new Carro ("Punto", "Fiat", "vermelha", 2010, 0)
const obj2 = new Carro ("SX4", "Suzuki", "prata", 2012, 0)
const obj3 = new Carro ("Corsa", "Chevrolet", "branca", 2011, 0)
const obj4 = new Carro ("Gol", "Volkswagen", "verde", 2015, 0)
const obj5 = new Carro ("Palio", "Fiat", "preta", 2014, 70)

obj1.apresentar()
obj2.apresentar()
obj3.apresentar()
obj4.apresentar()
obj5.apresentar()

obj2.acelerar(50)

obj5.frear(17)



