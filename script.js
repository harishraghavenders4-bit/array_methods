                                                //  Task no: 06

// 1.Looping through an Array

const numbers = [10,20,30,40];
// for loop
for(let i=0;i<numbers.length;i++){
    console.log(numbers[i]);
} 

// forEach
numbers.forEach((num)=>{
    console.log(num);
});

// for of
for(let number of numbers){
    console.log(number);
}

// for in
for(let number in numbers){
    console.log(numbers[number]);
}



// 2.Loop Through an Object

const student={
    name:"Bala",
    age:21,
    grade:"A"
};

for(let key in student){
    console.log(key,":",student[key]);
}



// 3.using map()

const marks = [50,60,70,80];
const reduceMark=10
const finalMarks = marks.map((num)=>{
    return num-reduceMark;
});
console.log(finalMarks);


// 4.Using filter()

const values=[5,12,8,25,3,15];
const finalValues = values.filter(num=>num>=10);
console.log(finalValues);


// 5.Using reduce()

const nums=[5,10,15,20];

const finalSum = nums.reduce((total,num)=>total+num);
console.log(finalSum);

