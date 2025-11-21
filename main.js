const employee1 = {
    name : "Ali" ,
    age : 25 ,
    jobTitle : "Engineer" ,
    isManager : false ,
    skills : ["technical knowledge" , "problem solving" , "team work" , "software skills"] ,
    salary : [8000 , 9000 , 10000] ,
};
const employee2 = {
    name : "Amr" ,
    age : 35 ,
    jobTitle : "Doctor" ,
    isManager : true ,
    skills : ["Medical knowledge" , "clinical skills" , "teamwork skills" , "compassion"] ,
    salary : [12000 , 13000 , 14000] ,
};
const employee3 = {
    name : "Omar" ,
    age : 24 ,
    jobTitle : "Teacher" ,
    isManager : false ,
    skills : ["ICDL" , "English" , "softskills" , "communication skills"] ,
    salary : [6000 , 7000 , 8000] ,
};
const allEmployee = [employee1 , employee2 , employee3 ];

var totalSalary1 = employee1.salary[0] +  employee1.salary[1] +  employee1.salary[2];
var avg1 = totalSalary1 / employee1.salary.length;

var totalSalary2 = employee2.salary[0] +  employee2.salary[1] +  employee2.salary[2];
var avg2 = totalSalary2 / employee2.salary.length;

var totalSalary3 = employee3.salary[0] +  employee3.salary[1] +  employee3.salary[2];
var avg3 = totalSalary3 / employee3.salary.length;

console.log(employee1.name);
console.log(employee1.jobTitle);
console.log(employee1.isManager);
console.log(employee1.skills.length);
console.log(avg1);
console.log(employee1.salary[0] +  employee1.salary[1] )

console.log(employee2.name);
console.log(employee2.jobTitle);
console.log(employee2.isManager);
console.log(employee2.skills.length);
console.log(avg2);

console.log(employee3.name);
console.log(employee3.jobTitle);
console.log(employee3.isManager);
console.log(employee3.skills.length);
console.log(avg3);

var totalCompanySalary = totalSalary1 + totalSalary2 + totalSalary3;
console.log(totalCompanySalary);

console.log(typeof employee1);                   
console.log(typeof employee1.name);                          
console.log(typeof employee1.age);
console.log(typeof employee1.jobTitle);
console.log(typeof employee1.isManager);
console.log(typeof employee1.skills);
console.log(typeof employee1.salary);
console.log(typeof totalSalary1);
console.log(typeof avg1);
console.log(typeof totalCompanySalary);
  
console.log("Hi, my name is " + allEmployee[0].name + " and i am " + allEmployee[0].age + " years old. I work as a " + allEmployee[0].jobTitle + ". My salary is " + allEmployee[0].salary[0] + ". I am a manager " + allEmployee[0].isManager + ". My skills is " + allEmployee[0].skills.length);
console.log("Hi, my name is " + allEmployee[1].name + " and i am " + allEmployee[1].age + " years old. I work as a " + allEmployee[1].jobTitle + ". My salary is " + allEmployee[1].salary[0] + ". I am a manager " + allEmployee[1].isManager + ". My skills is " + allEmployee[1].skills.length);
console.log("Hi, my name is " + allEmployee[2].name + " and i am " + allEmployee[2].age + " years old. I work as a " + allEmployee[2].jobTitle + ". My salary is " + allEmployee[2].salary[0] + ". I am a manager " + allEmployee[2].isManager + ". My skills is " + allEmployee[2].skills.length);