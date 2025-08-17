
const fs = require('fs');
// JSON stands for JavaScript  Object Notification.
// JSON is a ligthweigth
// format for storing and transporting data .
// JSON is often used when data is send from a Server .

const bioData = {
  name: "Shubham",
  age: 20,
  college: "Jain University",
};


// const objData = JSON.parse(jsonData);
// console.log(objData);

// 1: convert into JSON
// 2: dusere file me add kr dena hai 
// 3: readfile 
// 4 : again convert back to json object oroginal
// 5: print 

const jsonData = JSON.stringify(bioData);
// console.log(jsonData);

fs.writeFile("json1.json", jsonData,(err) => {
        console.log("done");
})

fs.readFile("json1.json", "utf-8",(err,data)=>{
// console.log(data);
const orgData = JSON.parse(data);
console.log(data);
console.log(orgData);
})



