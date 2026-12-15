
    const numbers = [10, 20, 30, 40, 50];

    let result = numbers.reduce(function(total, value) {
    return total + value;
}, 0);

console.log(result);