const URL="https://cat-fact.herokuppa.com/facts";

// let promise=fetch(URL);
// console.log(promise);

// use of async-await function for promise chaining
const getfacts= async ()=>{
    console.log("getting data....");
    let response= await fetch(URL);
    console.log(response);   //JSON format data
    let data= await response.json();   //json returns 2nd promise , so we use the await again
    console.log(data);  //array of objects
};