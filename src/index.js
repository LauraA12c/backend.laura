import express from "express"

const app = express()
const port = 3333

app.get("/", (request, response) =>{
response.json({ message: "Você conseguiu acessar o backend!"})
})

app.listen(port, () => {
console.log(`Servidor rodando na porta: ${port}!`)
})