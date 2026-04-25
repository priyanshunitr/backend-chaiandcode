import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter',(req,res)=>{
    res.send('Twitter API endpoint')
})

app.get('/login',(req,res)=>{
    res.send('<h1>Login endpoint</h1>')
})

app

app.listen(port, () => {
  console.log(`Example app listening on port ${port}!`)
})
