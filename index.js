import {vat, amount, Payment} from "./modules.js"
import { bookName, bookValue } from "./book.js"
import { default as someVehicle, noOfCars} from "./vehcle.js"

// import from our modules_modules/modules.js";
// import { invoices } from "./our_modules/invoices.js";
// import { payments } from "./our_modules/payments.js";

// import { payments, invoices } from "./our_modules/index.js";

// import("./our_modules/index.js").then((module)=>{
//     console.log(module.payments())
//     console.log(module.invoices())
// });


// async function loadModule() {
//  const module = await import('.//our_modules/index.js');  // Awaiting dynamic import or API call
//  console.log(module.payments());
//  console.log(module.invoices());
// }
// loadModule()

// try {
//     const result = await riskyOperation();
//     return result;
//   } catch (error) {
//     console.error(error);
//     throw new Error('Operation failed');
//   } finally {
//     // do an action
//   }
//14. Destructuring
  
//   const arraying= ["value 1", "value 2"];
//   const [result1, result2]=  arraying

//   console.log(result1)

//   const myobj= {
//     name: "Tobi",
//     car:"Toyota"
//   }

// const {name, car}= myobj
// console.log(name)






// console.log(vat)
// console.log(amount())

// const initPayment = new Payment("Opeyemi")
// console.log(initPayment.fetchPayer())

// console.log(bookName)

// try{
//     if(true){
//         fetchFromMTN()
//     }

// }catch{
//     console.log("no service")
// }

// console.log("we are still running")

// function fetchFromMTN(){
//     return 3
// }

// try{
//     fetchFromMTN()
//     fetchFromMTN()
//     console.log(fetchFromMTN())
// }catch(error){
//     console.log(error)
// }finally{
//     console.log("no matter what i am for you")
// }


// function anAction(){
//     try{
//         const result= fetchFromMTN()
//         return result
//     }catch(error){
//         return error.message;
//     }
// }

// console.log(anAction()) 

// const promise = new Promise((resolve, reject) => {
//     if(false) {
//         resolve("success");
//     }else{
//         reject("failed")
//     }
// });

// promise
//  .then((result) => {
//     console.log(result);
// })
//  .catch((error) => {
//     console.log(error)
//  })

// setTimeout(()=> {console.log("Yooo, I will be right soon")}, 5000)


setTimeout(() => {console.log("Yooo, I will be right soon")}, 5000) 

setTimeout(()=> {console.log("Hey you there?")}, 4000)