require('dotenv').config()
const express= require('express')

const app= express()
const port =4000

app.get('/',(req,res)=>{
    res.send('Hello world')
})
app.get('/twiter',(req,res)=>{
    res.send('gauravsoni')
})
app.get('/login',(req,res)=>{
    res.send('<h1>Please login to chai or code</h1>')
})

app.listen(process.env.PORT,()=>{
    console.log(`Example app listening on ${port}`)
})