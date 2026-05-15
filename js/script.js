let form = document.getElementById("contactForm");

if (form) {
    form.onsubmit = function(event) {
        event.preventDefault();

        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let subject = document.getElementById("subject").value;
        let message = document.getElementById("message").value;
        let formMessage = document.getElementById("formMessage");

        if (name == "" || email == "" || subject == "" || message == "") {
            formMessage.innerHTML = "Please fill out all fields.";
            formMessage.style.color = "darkred";
        } else {
            formMessage.innerHTML = "Thank you! Your message was submitted.";
            formMessage.style.color = "darkgreen";
        }
    };
}

let searchBox = document.getElementById("productSearch");
let productList = document.getElementsByClassName("product-section");

if (searchBox) {
    searchBox.onkeyup = function() {
        let searchText = searchBox.value.toLowerCase();

        for (let i = 0; i < productList.length; i++) {
            let productText = productList[i].innerText.toLowerCase();

            if (productText.includes(searchText)) {
                productList[i].style.display = "flex";
            } else {
                productList[i].style.display = "none";
            }
        }
    };
}