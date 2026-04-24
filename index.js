// console.log("Hello World")

//import/export method o ES5...node js use ES5
const fileF = require('fs')

//create
const fileCr = fileF.createWriteStream('Todo.txt')

//Write
const fileWr = fileF.writeFileSync('Todo.txt','First Task')

//Read
const fileRe = fileF.readFileSync('Todo.txt','utf-8')
console.log(fileRe);

//Edit..(append >>-- only add in last)
const fileEd = fileF.appendFileSync('Todo.txt','........ add this')

//Read Again Updated text
const fileUp = fileF.readFileSync('Todo.txt','utf-8')
console.log(fileUp);

//Delete...(unlinkSync >>-- delete a file or a symbolic link)
const fileDe = fileF.unlinkSync('deleteThis.txt')