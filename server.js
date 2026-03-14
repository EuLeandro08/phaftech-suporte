const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://leandrofuturecosta_db_user:Drmj1lj9twS2pVwA@ac-nlbqehe-shard-00-00.s6tesev.mongodb.net:27017,ac-nlbqehe-shard-00-01.s6tesev.mongodb.net:27017,ac-nlbqehe-shard-00-02.s6tesev.mongodb.net:27017/phaftech?ssl=true&replicaSet=atlas-7hokct-shard-0&authSource=admin&retryWrites=true&w=majority")
.then(()=>console.log("MongoDB conectado"))
.catch(err=>console.log(err))

const Chamado = mongoose.model("Chamado",{

cliente:String,
equipamento:String,
problema:String,
tecnico:String,
status:String,
data:String

})

app.get("/chamados", async (req,res)=>{

const chamados = await Chamado.find()

res.json(chamados)

})

app.post("/chamados", async (req,res)=>{

const chamado = new Chamado(req.body)

await chamado.save()

res.json(chamado)

})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));