//for production

//export const BASE_URL = "/api";


// fo local run
export const BASE_URL = 
location.hostname === "localhost"? "http://localhost:7777" :"/api";