function multiplier(factor){
    return function (number){
return number * factor;
    };
}
let double = multiplier(2);
console.log(double(5));
console.log(double(10));
console.log(double(15));
console.log(double(20));
//built in
function greet(name){
    return "Hello " + name
}
function ProcessUser(callback, name,gender){
    console.log(callback(name))
    console.log(callback(gender))
    // console.log(callback(name))
    // console.log(callback(name))
}

ProcessUser(greet, "John","female")
ProcessUser(greet, "Tola")
ProcessUser(greet, "Sade")

function calculate(a,b,operation){
    return operation(a,b);

}
function add(a,b){
    return a + b;
}
console.log(calculate(60,30,add))
//subtraction
function calculate(a,b,operation){
    return operation(a,b);

}
function sub(a,b){
    return a - b;
}
console.log(calculate(60,30,sub))
//multiplication
function calculate(a,b,operation){
    return operation(a,b);
}
function mul(a,b){
    return a * b;
}
console.log(calculate(60,30,mul))
//division
function calculate(a,b,operation){
    return operation(a,b);
}
function div(a,b){
    return a / b;
}
console.log(calculate(60,30,div))
//foreach
let ages=[20, 25, 30, 35, 40]
ages.forEach(age=>{console.log(age)})
//map
 let doubled=ages.map(age=>age*2)
 console.log(doubled)
//flter
let red=[1,2,3,4,5,6,7,8,9,10]
let even=red.filter(red=>red%2===0)
console.log(even)
let odd=red.filter(red=>red%2!=0)
console.log(odd)


let scores=[20,30,40,50,60,70,80,90,10]
let pass=scores.filter(score => score>=50)
console.log(pass);

let failed=scores.filter(score => score<50)
console.log(failed)
//reduce
let nums=[1,2,3,4,5,6,7,8,9,10]
let total=nums.reduce((a,b)=>a<b?a:b)
console.log(total)
//find
let ade=[11,7,3,4,5,6,7,8]
let found=ade.find(ade=>ade%2===0)
console.log(found)
let uses=[
    {name:"john", age:20},
    {name:"tola", age:25},

]
console.log(uses[0].name)
console.log(uses[1].name)
let user=uses.find(n=> n.name==="tola")
console.log(user)
