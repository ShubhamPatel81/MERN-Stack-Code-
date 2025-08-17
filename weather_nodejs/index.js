const http = require('http');
const fs = require('fs');
var requests = require('requests'); 
const { createSecretKey } = require('crypto');


const homeFile = fs.readFileSync("home.html", "utf-8");

const replaceVal =(temVal, orgVal)=>{
let temperature = temVal.replace("{%tempval%}", orgVal.current.temp_c);
// temperature = temperature.replace("{%tempmin%}", orgVal.main.temp_min);
// temperature = temperature.replace("{%tempmax%}", orgVal.main.temp_max);
temperature = temperature.replace("{%location%}", orgVal.location.region);
temperature = temperature.replace("{%country%}", orgVal.location.country);
temperature = temperature.replace("{%tempstatus%}", orgVal.cloud  );


return temperature;
}
const server = http.createServer((req,res) =>{
  if (req.url == "/"){
    requests("https://api.weatherapi.com/v1/current.json?key=75618b74e2224a65aad172626231910&q=India&aqi=yes")
    // requests("https://api.openweathermap.org/data/2.5/weather?q=Pune&appid=3d0fa6ddb3869100bfd0436c72e52527")
    .on('data',  (chunk) =>{
      const objData = JSON.parse(chunk);
      const arrData = [objData];
        //  console.log(arrData[0].main.temp); 
       const realTimeData = arrData.map((val)=>replaceVal( homeFile,val)).join("");
        // console.log(val.main);
        res.write(realTimeData);
        // console.log(realTimeData);
       }) 
    .on('end',  (err) =>{
      if (err) return console.log('connection closed due to errors', err);
     res.end();
      // console.log('end');
    });
  }
})


server.listen(1234,"127.0.0.1"); 