
function customPromiseAll(promises) {

    return new Promise((resolve, reject) => {

        let results = [];
        let completed = 0;

        for (let i = 0; i < promises.length; i++) {

            Promise.resolve(promises[i])

                .then((zac) => {

                    results[i] = zac;

                    completed++;

                    if (completed === promises.length) {
                        resolve(results);
                    }

                })
                .catch((error) => {
                    reject(error);
                });

        }

    });

}



// ==========================
// PROMISE 1
// ==========================

let promise1 = new Promise((resolve, reject) => {

    setTimeout(() => {

        resolve("HTML Loaded ✅");

    }, 1000);

});


// ==========================
// PROMISE 2
// ==========================

let promise2 = new Promise((resolve, reject) => {

    setTimeout(() => {

        resolve("CSS Loaded ✅");

    }, 2000);

});


// ==========================
// PROMISE 3
// ==========================

let promise3 = new Promise((resolve, reject) => {

    setTimeout(() => {

        resolve("JavaScript Loaded  ✅");

    }, 3000);

});


// ==========================
// TEST
// ==========================

Promise.all([promise1, promise2, promise3])

    .then((data) => {

        console.log("ALL PROMISES RESOLVED 🚀");

        console.log(data);

    })

    .catch((error) => {

        console.log("ERROR ❌", error);

    });
