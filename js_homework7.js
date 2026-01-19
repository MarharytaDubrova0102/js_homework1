var arr = [
    {
        userName:"Test",
        lastName:"Test",
        email:"test.test@gmail.com"
    },
    {
        userName:"Dmitro",
        lastName:"Porohov",
        email:"dmitro.porohov@yahoo.com"
    },
    {
        userName:"Andrii",
        lastName:"",
        email:"andrii@mail.ru" // Нам такі не підходять
    },
];

// Отримуємо всі email
var emails = arr.map(function(user) {
    return user.email;
});
console.log(emails);

// Створюємо регулярний вираз, який перевіряє email
var regex = /^[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)?@(gmail\.com|yahoo\.com)$/;

//Вибір email, які проходять перевірку
var trustedEmails =[];

for (var email of emails) {
    if (regex.test(email)) {
        trustedEmails.push(email);
}
}
console.log(trustedEmails);