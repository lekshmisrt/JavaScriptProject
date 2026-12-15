function getData(){
    return new Promise((resolve ) => {
        setTimeout(() => {
            resolve("Data received");
        }, 2000);
    });
}
async function fetchData(){
    console.log("Fetching Data");

    const result = await getData();
    console.log(result);
}
fetchData();
