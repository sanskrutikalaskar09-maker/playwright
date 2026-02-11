function asyncFunction() {
    console.log("Step 1: Start");

    setTimeout(() => {
        console.log("Step 2: Processing... (after 2 seconds)");
    }, 2000);

    console.log("Step 3: End");
}

asyncFunction();
