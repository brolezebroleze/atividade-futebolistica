const express = require('express')
const times = require('../dados.json')
const calcularSubtotais = ()=>{
    times.forEach(t=>{
        t.pontos = (t.vitorias * 3) + (t.empates)
    })
}
const listartimes= (req, res)=>{
    calcularSubtotais()
    res.send(times)
}

const novoTime = (req, res) => {
    if(req.body){
        times.push(req.body)
        res.send("Time cadastrado, em processamento")
    }else{
        res.send("Erro ao receber dados")
    }
}

const porta = 3000
const app = express()
app.use(express.urlencoded({extended:true}))

app.post("/",novoTime)
app.get("/",listartimes)

app.listen(porta,()=>{
    console.log(`Servidor http://127.0.0.1:${porta}`)
    console.log(`times http://127.0.0.1:5500/times/`)
})
