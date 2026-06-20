// 1. let 和 const
// let 可以重新赋值，const 不能重新赋值
let age = 18;
age = 20;
console.log(age, 'let 可以重新赋值');

const name = '张三';
console.log(name, 'const 不能重新赋值');

// 2. 模板字符串
// 使用反引号，写字符串更方便
const info = `我叫${name}, 今年${age}岁`;
console.log(info, '模板字符串');

// 3. 默认参数
function greet(userName = '同学') {
    return `你好, ${userName}`;
}
console.log(greet(), '默认参数');
console.log(greet('李四'), '传入参数');

// 4. 解构赋值
// 可以更方便地从数组或对象中取值
const arr = [10, 20];
const [a, b] = arr;
console.log(a, b, '数组解构');

const user = {
    username: '王五',
    city: '北京'
};
const { username, city } = user;
console.log(username, city, '对象解构');

// 5. 展开运算符
// 可以展开数组或对象
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log(arr2, '展开数组');

const obj1 = { x: 1, y: 2 };
const obj2 = { ...obj1, z: 3 };
console.log(obj2, '展开对象');

// 6. 箭头函数
// 写函数更简洁
const add = (num1, num2) => {
    return num1 + num2;
};
console.log(add(10, 20), '箭头函数');

// 7. 简单总结
console.log('ES6 重点：let、const、模板字符串、默认参数、解构赋值、展开运算符、箭头函数');