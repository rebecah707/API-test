document.getElementById("convertBtn").addEventListener("click", () => {

    //
    let amount = Number(document.getElementById("amount").value);
    let base = document.getElementById("base").value.trim().toUpperCase();
    let target = document.getElementById("target").value.trim().toUpperCase();

    //
    if(!amount || !base || !target){
        document.getElementById("result").textContent = "Fill all fields";
        return;
    }

    // 
    fetch(`https://api.frankfurter.dev/v1/latest?base=USD&symbols=TZS
`)
    .then(response => response.json())
    .then(data => {

        console.log(data); // TASK 2

        // TASK 3: check currency
        let rate = data.rates[target];

        if(!rate){
            document.getElementById("result").textContent =
            "Invalid currency";
            return;
        }

        // TASK 1: conversion
        let convertedAmount = amount * rate;

        document.getElementById("result").textContent =
        `${amount} ${base} = ${convertedAmount.toFixed(2)} ${target}`;

        // TASK 4: date
        document.getElementById("date").textContent =
        "Rates as of " + data.date;

        // TASK 5: table
        let tableBody = document.getElementById("tableBody");
        tableBody.innerHTML = "";

        Object.entries(data.rates).forEach(([code, rate]) => {
            tableBody.innerHTML += `
                <tr>
                    <td>${code}</td>
                    <td>${rate}</td>
                </tr>
            `;
        });

    })
    .catch(error => {
        console.log(error);
        document.getElementById("result").textContent =
        "Network Error";
    });

});
// corrected API 
https://api.frankfurter.dev/v1/latest?from=USD