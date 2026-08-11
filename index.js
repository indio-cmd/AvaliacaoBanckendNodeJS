import express from "express"
import celsius from "./router/celsius.js"

const app = express()
app.use(express.json())

app.use(celsius)

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000")
})