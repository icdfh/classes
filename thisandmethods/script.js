// // Метод - это у нас функция, но только внутри обьекта
// // Чаще всего описывает поведение обьекта



// // const user = {
// //     name: "Dana",
// //     sayHi(){
// //         console.log("Hi")
// //     }
// // }

// // user.sayHi();
// // Метод = действие

// // const user = {
// //     name: "Madiyar",
// //     greet(){
// //         console.log("Hello, " + this.name)
// //     }
// // }

// // user.greet()

// // const account = {
// //     balance: 1000,
// //     deposit(amount){
// //         this.balance += amount;
// //     }
// // }
// // account.deposit(500)
// // account.deposit(2000)

// // console.log(account.balance)

// // const product = {price:100}
// // const updated = {...product, price:120}

// // console.log(updated.price)
// // console.log(product.price)

// // const product = {
// //     price:100,
// //     updatePrice(newPrice){
// //         this.price = newPrice
// //     }
// // }
// // product.updatePrice(120)

// // console.log(product.price)

// // const app = {
// //     version: "1.0",
// //     user:{
// //         name: "Aibar",
// //         info(){
// //             console.log("User: " + this.name)
// //         }
// //     }
// // }
// // app.user.info()

// // const students = [
// //     {
// //         name: "Stas",
// //         gpa: 3.9,
// //         info(){
// //             return `${this.name} - ${this.gpa}`
// //         }
// //     },
// //     {
// //         name: "Aruzgan",
// //         gpa: 3.7,
// //         info(){
// //             return `${this.name} - ${this.gpa}`
// //         }
// //     }
// // ]
// // console.log(students[0].info())

// // const cart = {
// //     items: [],
// //     addItem(product){
// //         this.items = [...this.items, product]
// //     },
// //     getTotal(){
// //         return this.items.reduce((sum,p) => sum + p.price,0)
// //     }
// // }
// // cart.addItem({title: "Phone", price: 200000})
// // cart.addItem({title:"Case", price: 5000})

// // console.log(cart.getTotal())

// const order = {
//     id: 1,
//     items: [
//         {title: "Latte", price: 1500},
//         {title: "Croisstant", price:800}
//     ],
//     addItem(item){
//         this.items = [...this.items, item]
//     },
//     getAvg(){
//         const {items} = this;
//         return items.reduce((s,p) => s + p.price, 0) / items.length
//     }
// }
// order.addItem({title: "Tea", price:600})

// console.log(order.getAvg())




// Класс -> это шаблон(чертеж, макет) для создания обьектов \


// class Student{
//     constructor(name, major, gpa){
//         this.name = name;
//         this.major = major
//         this.gpa = gpa
//     }
// }

// const s1 = new Student("Aruzhan", "Informatics", 3.7)
// console.log(s1)

// constructor -> он запускается при создание обьекта
// new Student() -> создания нового обьекта
// this.name = name -> кладем значение внутрь обьекта


// class Student{
//     constructor(name, major, gpa){
//         this.name = name
//         this.major = major
//         this.gpa = gpa
//     }
//     getInfo(){
//         return `${this.name} (${this.major} - GPA: ${this.gpa})`
//     }
//     isExcellent(){
//         return this.gpa >= 3.5
//     }
// }

// const s = new Student("Islam","Programming", 3.7)
// console.log(s.getInfo())
// console.log(s.isExcellent)


// class Course{
//     constructor({title, hours,teacher}){
//         this.title = title
//         this.hours = hours
//         this.teacher = teacher
//     }
// }

// const baseData = {title: "Frontend", hours: 50};
// const c = new Course({...baseData, teacher: "Aruzhan"})

// const js = new Course({
//     title: "JS Basics",
//     hours: 40,
//     teacher: "Petrovich"
// })
// console.log(js)

// class Logger {
//     log(...args){
//         console.log("Log:", ...args)
//     }
// }
// new Logger().log("Hello", 123, {a:1})


// static, constructor 

// class MathTools{
//     static sum(a,b){
//         return a + b;
//     }
// }
// console.log(MathTools.sum(5,7))

// class BankAccount {
//     #balance = 0

//     deposit(amount){
//         this.#balance += amount
//     }

//     getBalance(){
//         return this.#balance
//     }
// }

// const acc = new BankAccount()
// acc.deposit(5000)
// acc.deposit(3000)
// console.log(acc.getBalance())


// class User{
//     constructor(name){
//         this.name = name
//     }

// }

// class Admin extends User{
//     constructor(name,role){
//         super(name)
//         this.role = role
//     }

//     deleteUser(){
//         console.log(`${this.name} удалил пользователя`)
//     }
// }

const a = new Admin("Zhan", "superadmin")
a.deleteUser();