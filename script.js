// Javascript Assignment 6

// Exercise 2 — Shopping List
let input = document.getElementById("itemInput");
let button = document.getElementById("addItemButton");
let list = document.getElementById("shoppingList");
let total = document.getElementById("totalItems");

let shopping = ["Milk", "Bread", "Eggs", "Rice", "Sugar"];

function showList() {
    list.innerHTML = "";

    for (let i = 0; i < shopping.length; i++) {
        list.innerHTML += "<p>" + shopping[i] + "</p>";
    }

    total.innerHTML = "Total Items: " + shopping.length;
}

button.addEventListener("click", function () {
    shopping.push(input.value);
    showList();
    input.value = "";
});

showList();