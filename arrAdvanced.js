const arr = [5, 3, 8, 1, 4, 'five', 'two', 'Eight', 8, 'eight'];

let res = arr.indexOf(1);
console.log(res);

res = arr.indexOf('six');
console.log(res);

res = arr.lastIndexOf(8);
console.log(res);

res = arr.findIndex(e => typeof e === 'string' && e.toLowerCase() === 'eight');
console.log(res);

res = arr.find(e => typeof e === 'string' && e.length === 5);
console.log(res);

arr.filter(e => typeof e === 'number' && e % 2 === 0).forEach(e => console.log(e));

const newArr = arr.map(e => {
    if (typeof e === 'number') {
        return e * 2;
    } else if (typeof e === 'string') {
        return e.toUpperCase();
    }
});

console.log(newArr);
console.log(arr);

const numberArr = [5, 3, 8, 1, 4, 8, 10, 12, 15, 18];
let accNumber = 0;
numberArr.forEach(e => accNumber += e);
console.log(`sum = ${accNumber}`);

let multNumber = 1;
numberArr.forEach(e => multNumber *= e);
console.log(`multiplication = ${multNumber}`);

res = numberArr.reduce((acc, e) => acc + e, 0);
console.log(`sum with reduce = ${res}`);

res = numberArr.reduce((acc, e) => acc * e, 1);
console.log(`multiplication with reduce = ${res}`);

min = numberArr.reduce((acc, e) => {
    if (e < acc) {
        return e;
    }
    return acc;
}, numberArr[0]);
console.log(`min = ${min}`);