"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const numbers = [1, 2, 3];
const numbers2 = [...numbers];
numbers2[2] = 1;
console.log(...numbers2);
// создание копии массива ... (spread)
const user = {
    username: "I",
    age: 23,
    isLegal: true
};
const userCopy = { ...user };
userCopy.age = 24;
console.log(user, userCopy);
const testArray = [2, 3, 4, 6, 7];
//добавление в конец массива
testArray.push(777);
//в начало
testArray.unshift(999);
//удвление элементов
// с начала
testArray.shift();
// поиск по массиву
const findElement = testArray.find(item => item >= 200);
//вернет все элементы по условию
const findingElements = testArray.filter(item => item >= 200);
console.log(testArray);
//# sourceMappingURL=lesson3.js.map