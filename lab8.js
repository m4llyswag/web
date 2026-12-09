// ЗАДАНИЕ 1
function pickPropArray(objects, prop) {
    const values = [];

    for (const obj of objects) {
        if (Object.hasOwn(obj, prop)) {
            values.push(obj[prop]);
        }
    }

    return values;
}

const students = [
    { name: 'Павел', age: 20 },
    { name: 'Иван', age: 20 },
    { name: 'Эдем', age: 20 },
    { name: 'Денис', age: 20 },
    { name: 'Виктория', age: 20 },
    { age: 40 },
];

const result = pickPropArray(students, 'name');
console.log(result); 

// ЗАДАНИЕ 2
function createCounter() {
    let count = 0;

    return function () {
        count++;
        console.log(count);
    };
}

const counter1 = createCounter();
counter1();
counter1();

const counter2 = createCounter();
counter2();
counter2();

// ЗАДАНИЕ 3
function spinWords(string) {
    const result = [];
    const words = string.split(' ');

    for (const word of words) {
        if (word.length >= 5) {
            result.push(word.split('').reverse().join(''));
        } else {
            result.push(word);
        }
    }

    return result.join(' ');
}

const result1 = spinWords('Привет от Legacy');
console.log(result1); 

const result2 = spinWords('This is a test');
console.log(result2); 

// ЗАДАНИЕ 4
function twoSum(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                return [i, j];
            }
        }
    }

    return [];
}

console.log(twoSum([2, 7, 11, 15], 9)); 

// ЗАДАНИЕ 5
function longestCommonSubstring(words) {
    if (words.length === 0) {
        return '';
    }

    const first = words[0];
    let result = '';

    for (let start = 0; start < first.length; start++) {
        for (let end = start + 2; end <= first.length; end++) {
            const part = first.slice(start, end);
            let count = 0;

            for (const word of words) {
                if (word.includes(part)) {
                    count++;
                }
            }

            if (count === words.length && part.length > result.length) {
                result = part;
            }
        }
    }

    return result;
}

console.log(longestCommonSubstring(['цветок', 'поток', 'хлопок'])); 
console.log(longestCommonSubstring(['собака', 'гоночная машина', 'машина'])); 

