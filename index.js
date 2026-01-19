const express = require("express")

const app = express()

const StudentRouter = require("./routes/student")
app.use(express.json())

app.use("/student", StudentRouter)

// let data = [
//     { id: 1, name: "asif" },
//     { id: 2, name: "asim" },
//     { id: 3, name: "Ali" }
// ]
// app.get("/", (req, res) => {
//     res.send("Hello from ABC Route")
// })

// app.get("/", (req, res) => {
//     res.json(data)
// })

// app.get("/abc", (req, res) => {  // Api
//     res.json(data)
// })


app.listen(5000, () => {
    console.log("Server is Running on Port 5000, Url = http://localhost:5000")
})
