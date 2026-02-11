let myPromis = new Promise ((resolve, reject) => {
    setTimeout (() => {
        const success = false;
        if(success) {
            resolve("operation successful");
        
        } else {
            reject(new Error("Operation failed"));
        }
    }, 1000);
});
 myPromis
 .then((result) => {
    console.lof(result);
 }
)
 .catch((error) => {
    console.error(error.message);
 }
 )
 .finally(() => {
    console.log("promise settled(completed)");
 }
)