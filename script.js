//задача 1
let text = "Agugaga";   
let num = 99;         
let empty;           

console.log(empty);          
console.log(num > 100);      
console.log(num < 100);     
console.log(Number("abc"));  
console.log(typeof num);     
console.log(typeof text);    

//задача 2
let amount = prompt("Введите сумму покупки:");

let discount = 0;

if (amount >= 100 && amount <= 500) {
    discount = 5;
} else if (amount > 500 && amount <= 1000) {
    discount = 10;
} else if (amount > 1000) {
    discount = 15;
}

let finalAmount = amount - (amount * discount / 100);

console.log("Сумма:", amount);
console.log("Скидка:", discount + "%");
console.log("Итог:", finalAmount.toFixed(2));

