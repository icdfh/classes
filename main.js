// // =======================
// // Данные студентов
// // =======================

// const students = [
//     {
//         id: 1,
//         fullName: "Аружан Сулеймен",
//         major: "Информатика",
//         gpa: 3.9,
//         courses: ["JS Basics", "HTML/CSS", "Алгоритмсы", "Node.js", "React"]
//     },
//     {
//         id: 2,
//         fullName: "Диас Касым",
//         major: "Финансы",
//         gpa: 3.2,
//         courses: ["Эконимика", "Макро/микро экономика", "Маркетинг", "Excel", "Power BI"]
//     },
//     {
//         id: 3,
//         fullName: "Станислав Богданов",
//         major: "Дизайн",
//         gpa: 3.7,
//         courses: ["UX/UI", "Figma", "Типографика", "Брендинг", "Adobe ins", "Prototyping"]
//     },
//     {
//         id: 4,
//         fullName: "Самат Рысбек",
//         major: "Информатика",
//         gpa: 2.9,
//         courses: ["С++", "Структуры данных", "Сети", "Linux"]
//     },
//     {
//         id: 5,
//         fullName: "Мадина Жаксылык",
//         major: "Маркетинг",
//         gpa: 3.5,
//         courses: ["Digital Marketing", "SMM", "Копирайтинг", "Аналитика", "Таргет"]
//     }
// ];


// // =======================
// // Фильтрация и reduce
// // =======================

// // Топ студенты
// const topStudents = students.filter(student => student.gpa >= 3.5);

// // Сумма GPA
// const totalGpa = students.reduce((sum, student) => sum + student.gpa, 0);

// // Средний GPA
// const avgGpa = totalGpa / students.length;

// // Подсчёт курсов
// const totalCourses = students.reduce((sum, student) => sum + student.courses.length, 0);
// const avgCourses = totalCourses / students.length;


// // =======================
// // Применение в HTML
// // =======================

// document.getElementById("avgGpa").textContent = avgGpa.toFixed(2);
// document.getElementById("topCount").textContent = topStudents.length;
// document.getElementById("avgCourses").textContent = avgCourses.toFixed(1);
// document.getElementById("totalStudents").textContent = students.length;


// // =======================
// // Рендер студентов
// // =======================

// function renderStudents(list, containerId) {
//     const container = document.getElementById(containerId);
//     container.innerHTML = "";

//     list.forEach(student => {
//         const card = document.createElement("div");
//         card.className = "student-card";

//         card.innerHTML = `
//             <div class="student-header">
//                 <div class="student-name">${student.fullName}</div>
//                 <div class="student-gpa">GPA: ${student.gpa}</div>
//             </div>

//             <ul class="course-list">
//                 ${student.courses
//                     .map(course => `<li class="course-item">${course}</li>`)
//                     .join("")}
//             </ul>
//         `;

//         container.appendChild(card);
//     });
// }

// // Рендер данных
// renderStudents(students, "allStudents");
// renderStudents(topStudents, "topStudents");

// Что такое деструктуризация

// Это способ быстро доставать даннных из обьекта или массива,
//  записывая меньше кода

// Это обычный обьект без деструктуризации
// const student = {name: "Diana", gpa: 3.8};
// const name = student.name
// const gpa = student.gpa
// console.log(name, gpa)

// С деструктуризацией
// const {name,gpa} = student;



// const exam = {
//     title: "JS Basics",
//     duration:90,
//     attempts:3
// };

// const {title, duration} = exam;

// console.log(title)
// console.log(duration)


// Переименование переменных(ключей)
// const student = {
//     name: "Dana",
//     gpa: 3.6,
//     favouriteSubject: "JS"
// }

// const { name:fullName, gpa:grade, favouriteSubject:f } = student

// console.log(fullName)
// console.log(grade)
// console.log(f)

// Значение по умолчанию(это когда мы можем сами добавить данные)
// const student ={name:"Aruzhan"};
// const {name, city = "Almaty"} = student
// console.log(city)


// const attempt = {
//     student: {name: "Aurean", id: "s01"},
//     exam: {title: "JS", score: 95}
// }

// const{
//     student:{name},
//     exam:{score}
// } = attempt

// console.log(name)
// console.log(score)

// Это у нас деструктуризация с массивом
// const scores = [90, 72, 85]

// const [first, second, third] = scores

// console.log(first, third)
// console.log(second)


// function printStudent({name, gpa}){
//     console.log(`${name} - ${gpa}`)
// }
// printStudent({name: "Aruzhan", gpa: 3.8})

// Spread и Rest 
// ... 

// Spread -> дает возможность разобрать обьект или массив на отдельные элементы

// Запомнить 
// SPREAD = "достань все"
// SPREAD = "раскрой содержимое"

// Копировать обьект/массив
// расширять обеькты
// обьединять обеькты
// передавать элементы массива в функцию

// const user2 = user

// const fruit = {name: "Banana", kg: 1.7}
// const copy = {...fruit}
// console.log(copy)

// const car = {name: "BMW", from: "Italy"};
// const updated = {...car, from: "Germany"}
// console.log(updated)

// const a = [1,2,3]
// const b = [...a,4,5]
// console.log(b)

// function sum(a,b,c){
//     return a + b + c
// }
// const nums  = [2,4,6]

// sum(...nums)

// spread - раскрывает обьект или массив. 
// Думаем: "развернуть/ скопировать/расширить/передать внутрь функции"

// Rest - собирает остаток
// Если Spread раскрывает,
//  то REST наоборот собирает в корзинку оставшиеся элементы

// const game = {id: 1, name: "Dead cells", genre: "roglike", price: 3000}

// const {name,price, ...other} = game

// console.log(name)
// console.log(price)
// console.log(other)

// const [first, ...other] = [10,20,30,40]

// console.log(first)
// console.log(other)

// const obj = { a: 1, b: 2 }
// Spread
// const copy = {...obj}
// Rest
// const {a,...other} = obj

// console.log(copy)
// console.log(other)


// Задачки 

// 1.
// const student = { name: "Aruzhan", gpa: 3.9, city: "Almaty"}

// const {name, gpa} = student

// console.log(name)
// console.log(gpa)

// 2.
// const exam = {title: "Frontend", attempts: 3}

// const {title: examTitle, attempts} = exam
// console.log(examTitle)

// 3
// const user = {name: "Dana"}

// const {name, country = "Kazakhstan"} = user
// console.log(country)

// 4
// const attempt = {   
//     student: {name: "Aruzhan", id: "s001"},
//     exam:{title:"Js", score: 88}
// }

// const{
//     student:{name},
//     exam:{score}
// } = attempt

// console.log(name)
// console.log(score)


// 5
// const numbers = [10,20,30]

// const [a, , c] = numbers
// console.log(a,c)

// 6
// const user = {
//     id: 1,
//     name: "Dana",
//     role: "student",
//     city: "Astana"
// }

// const {name, ...others} = user;
// console.log(name)
// console.log(others)

// 7
// const student = {name: "Aruzhan", gpa:3.8}

// const updated = {...student, city: "Almaty"}
// console.log(updated)

// 8
// const grades = [5,4,5,3,4]

// const[first, ...others] = grades
// console.log(first)
// console.log(others)

// 9
// const frontend = ["HTML", "CSS"]
// const backend = ["Node", "Express"]

// const stack = [...frontend, ...backend];
// console.log(stack)

// 10
