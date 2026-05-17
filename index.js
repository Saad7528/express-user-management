const express = require('express')
const cors = require('cors')
const app = express()
const port = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());


const users = [
  {
    "id": 1,
    "name": "Rahim Uddin",
    "email": "rahim.uddin@example.com",
    "age": 28
  },
  {
    "id": 2,
    "name": "Karim Hasan",
    "email": "karim.hasan@example.com",
    "age": 34
  },
  {
    "id": 3,
    "name": "Sadia Islam",
    "email": "sadia.islam@example.com",
    "age": 25
  },
  {
    "id": 4,
    "name": "Tariqul Alam",
    "email": "tariqul.alam@example.com",
    "age": 42
  },
  {
    "id": 5,
    "name": "Nusrat Jahan",
    "email": "nusrat.jahan@example.com",
    "age": 30
  }
]




app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/users', (req, res) => {
  res.send(users)
})

app.post('/users', (req, res) => {
  console.log('Post method is working', req.body);

  const newUser = req.body;
  newUser.id = users.length +1;
  users.push(newUser)
  res.send({success: true, data: newUser, message: 'User add successful'})
} )

app.get('/products', (req, res) => {
  res.send('All Products is here')
})

app.listen(port, () => {
  console.log(`Server is running on port ${port}`)
})
