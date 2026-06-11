// zad1
let number = parseFloat(-8);
if (number < 0) {
 console.log("Число отрицательное");
} else {
 console.log("Число не отрицательное");
}

// zad2
const str = "Привет, мир!";
console.log(str.length);

// zad3
let str3 = "Мир";
console.log(str3[str3.length - 1]);

// zad4
let num4 = 8; 
console.log(num4 % 2 === 0 ? "Число четное" : "Число нечетное");

// zad5
let word1 = "Книга";
let word2 = "Карта";
console.log(word1[0] === word2[0] ? "Первые буквы совпадают" : "Первые буквы не совпадают");

// zad6
let str6 = "Привет";
if (str6.length > 1) {
    console.log(str6[str6.length - 2]);
}

// zad7
let a7 = 10;
let b7 = 2;
console.log(a7 % b7 === 0 ? "Делится" : "Не делится");

// zad8
for (let i = 1; i <= 100; i++) {
    console.log(i);
}

// zad9
for (let i = 100; i >= 1; i--) {
    console.log(i);
}

// zad10
let str10 = "Привет";
let arrLetters = str10.split('');
console.log(arrLetters);

// zad11
let number11 = 12345;
let digits = String(number11).split('').map(Number);
console.log(digits);

// zad12
let number12 = 12345;
let reversedNumber = parseInt(String(number12).split('').reverse().join(''), 10);
console.log(reversedNumber);

// zad13
let arr13 = [];
for (let i = 1; i <= 10; i++) {
    arr13.push(i);
}
console.log(arr13);

// zad14
let arr14 = [];
for (let i = 2; i <= 100; i += 2) {
    arr14.push(i);
}
console.log(arr14);

// zad15
let fractions = [1.234, 5.678, 9.1011];
let roundedFractions = fractions.map(num => Math.round(num * 10) / 10);
console.log(roundedFractions);