function great(message, ...names){
    console.log(message);
    console.log(names);
}

great("hello","Sam", "au", "rv");

const user = {
    name: 'Sam',
    role: 'Tester' ,
    experience: '5',
    location: 'India'
};

const {name , role, ...otherDetails} = user;

console.log(name);
console.log(role);
console.log(otherDetails);