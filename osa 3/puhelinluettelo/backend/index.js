const express = require('express')
const morgan = require('morgan')
const fs = require('fs')
const path = require('path')
const app = express()

const FILE = path.join(__dirname, 'persons.json')

app.use(express.static('dist'))

app.use(express.json())

morgan.token('body', request => JSON.stringify(request.body))

app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))

let persons = JSON.parse(fs.readFileSync(FILE, 'utf8'))

const save = () => {
  fs.writeFileSync(FILE, JSON.stringify(persons, null, 2))
}

app.get('/api/persons', (request, response) => {
  response.json(persons)
})

app.get('/info', (request, response) => {
  const date = new Date()
  response.send(`<p>phone book has ${persons.length} people</p> <p>${date}</p>`)
})

app.get('/api/persons/:id', (request, response) => {
  const id = request.params.id
  const person = persons.find(person => person.id === id)

  if(!person) {
    return response.status(400).json({ 
      error: 'content missing' 
    })
  }
  response.json(person)
})

app.delete('/api/persons/:id', (request, response) => {
  const id = request.params.id
  const person = persons.find(person => person.id === id)

  if (person) {
    persons = persons.filter(p => p.id !== id)
    save()
    response.json(person)
  } else {
    response.status(404).end()
  }
})

app.post('/api/persons', (request, response) => {

  const person = request.body
  
  const isName = persons.find(p => p.name === person.name)

  if (!person.name || !person.number) {
    return response.status(400).json({ 
      error: 'content missing' 
    })
  }
  if(isName) {
    return response.status(400).json({ error: 'name is already in database' })
  }

  person.id = String(Math.floor(Math.random() * (Math.floor(10000) - Math.ceil(1)) + Math.ceil(1)))
  persons = persons.concat(person)
  save()
  response.json(person)
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})