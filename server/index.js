const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const { encrypt,decrypt } = require("./EncriptionHandler")
// const PORT = process.env.PORT || 3000;
const PORT = 4000;



try {
  const app = express();
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));


  const db = mysql.createConnection({
    user: 'root',
    host: 'localhost',
    password: 'Ayan@2312',
    database: 'passwordmanager'
  })
  // console.log(db);

  db.connect((err) => {
  if (err) {
    console.error('Error connecting to the database:', err);
    return;
  }
  console.log('Connected to the MySQL database.');
});


// db.end((err) => {
//   if (err) {
//     console.error('Error closing the database connection:', err);
//     return;
//   }
//   console.log('Database connection closed.');
// });



  app.get("/", (req, res) => {
    res.send("success");
  })

  app.get("/showpassword",(req,res)=>{
    db.query('SELECT * FROM passwords;', (err,result)=>{
      if(err){
        console.error(err);
      }else{
        res.send(result);
      }
    })
  })

  app.post("/addpassword", (req, res) => {
    const { password, title } = req.body;
    const hashedPassword = encrypt(password);
    console.log(password, title);
    db.query("INSERT INTO passwords (password, title, iv) VALUES (?,?,?)", [hashedPassword.password, title, hashedPassword.iv], (err, result) => {
      if (err) {
        console.error(err);
        res.status(400).send();
      } else {
        res.send("Success");
      }
    })
  })

  app.post('/decryptpassword',(req,res) => {
    res.send(decrypt(req.body));
  })



  app.listen(PORT, () => {
    console.log(`Server listening on port: ${PORT}`);
  });
} catch (error) {
  console.error(error);
}

