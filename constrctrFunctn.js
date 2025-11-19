function greet(name, age){
    this.name = name;
    this.age = age;

    this.introduction = function(){
        console.log(`hii my name is ${name} and I am ${age} year old`);
        
    }
};

let user1 = new greet("priti Bandewar", 21);
let user2 = new greet("Jyoti Bandewar", 23);

user1.introduction();
user2.introduction();