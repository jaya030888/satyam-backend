const express= require('express');
// require('dotenv').config();
const mysql=require('mysql2');
const cors=require('cors')

let app=express();
app.use(cors())
app.use(express.json());


let db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'root',
    database:'login'
})

db.connect((error)=>{
    if(error){
        console.log(error);   
    }
    console.log('connected to db');
    
})

app.post('/register', (req, res) => {
    const { name, password,email } = req.body;

    const sql = 'INSERT INTO logs (name, password, email) VALUES (?, ?, ?)';

    db.query(sql, [name, password, email], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error' });
        }

        res.status(201).json({
            message: 'User registeration successful',
            insertedId: result.insertId
        });
    });
});


app.post('/login', (req, res) =>{
  const {email, password} = req.body
  console.log(email)
  console.log(password)
  let sql = 'SELECT * FROM logs where email= ?'
  db.query(sql,[email], (err, result)=>{
    if (err){
      console.log('Something went wrong')
    }

    if (result[0].email === email && result[0].password === password) {
      res.json({
        message: 'Login successful'
      })
    }

    else{
      res.json({
        error: 'Invalid credentials'
      })
    }
  })

})


app.listen(3000,()=>{
    console.log(`server started on 3000`);
    
})