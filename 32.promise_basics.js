//Promise definaiton
let myPromise = new Promise((resolve, reject) => {
    let myStatus = true;
    if (myStatus) {
        resolve("success message");
    }
    else {
        reject("fail Message");
    }
})


//wneever hey then is a kind of member in promise

//toppercase() in


// catch

//
myPromise.then(
    (successresultSet) => {
        //  you can write our movie
    }).catch((failMessage) => {
        console.log(failMessage);
    })