const express = require('express')
const userRoute = require('./src/v1/routes/user')

const app = express()

app.use(express.json())

app.use(userRoute)

app.get('/users/', (req, res)=>{
    res.send('get users')
})

app.post('/users/', (req, res)=>{
    res.send('User saved')
})

app.put('/users/', (req, res)=>{
    res.send('User put')
})

app.delete('/users/', (req, res)=>{
    res.send('User deleted')
})

app.listen(3000, ()=> {
    console.log('listen on Port 3000')
})