const person = {
    firstName:"Sam",
    lastName:"k",
    age:30,
    fullName: function() {
        return this.firstName + " " + this.lastName +" " + this.age
    }
};
console.log(person.fullName());
console.log(person);

const person1 = {
    firstName:"Sam",
    lastName:"B",
    age:30}
    console.log(person1.firstName);
    console.log(person1);