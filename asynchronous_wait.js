function getData() {
    return new Promise((resolve , reject) => {
        setTimeout(() => {
            resolve("Data recieved");
        }, 2000);
    }
    );
}

async function showData() {
    console.log("Fectching data...");

    const result = await getData();
    console.log(result);
    console.log("completed");
    console.log("completed123");
    
}
showData();


async function sayHello(){
    return "hello";
}

async function ShowMessage() {
   const message = await sayHello();
   console.log(message);
    
}
ShowMessage();