const mongoose = require('mongoose')

if (process.argv.length < 3) {
  console.log('give password as argument')
  process.exit(1)
}

const password = process.argv[2]

const url = `mongodb+srv://pvptomppa_db_user:${password}@cluster0.mwh3srz.mongodb.net/`

mongoose.set('strictQuery', false)
mongoose.connect(url, { family: 4 })

const personSchema = new mongoose.Schema({
  name: String,
  number: String,
})

const Person = mongoose.model('Person', personSchema)

if(process.argv.length === 5) {
    const person = new Person({
        name: process.argv[3],
        number: process.argv[4]
    })

    person.save().then(result => {
  console.log('added ' + process.argv[3] + ' number ' + process.argv[4] + ' to phonebook')
  mongoose.connection.close()
})
}
if(process.argv.length === 4) {
    console.log('nimi tai puhelinnumero puuttuu')
    mongoose.connection.close()
}
if(process.argv.length === 3) {
    console.log('phonebook: ')
    Person.find({}).then(result => {
  result.forEach(person => {
    console.log(person.name + ' ' + person.number)
    mongoose.connection.close()
  })
})
}

