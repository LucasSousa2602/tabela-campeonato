class Time {
    constructor (nome) {
        this.nome = nome
        this.vitorias = 0
        this.empates = 0
        this.derrotas = 0
        this.golsMarcados = 0
        this.golsSofridos = 0
    } 
    calcularPontos () {
        return this.vitorias *3 + this.empates 
    }
    calcularSaldo () {
        return this.golsMarcados - this.golsSofridos 
    }
    registrarFimDeJogo (golPro, golsContra) {
        this.golsMarcados += golPro
        this.golsSofridos += golsContra
        if (golPro > golsContra) {this.vitorias ++}
        else if (golPro < golsContra) {this.derrotas ++}
        else {this.empates ++}
    }
}

let gremio = new Time ("gremio")
gremio.registrarFimDeJogo(10, 0)
gremio.registrarFimDeJogo(0, 0)
console.log(gremio)
