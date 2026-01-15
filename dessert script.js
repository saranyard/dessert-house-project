
// Select all parent li that have dropdowns
const parents = document.querySelectorAll('.menu > li');

parents.forEach(parent => {
    const dropdown = parent.querySelector('.dropdown');
    if (dropdown) {
        parent.addEventListener('click', (e) => {
            e.stopPropagation(); // prevent click from bubbling
            // toggle the dropdown
            dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
        });
    }
});

// Close dropdown if clicked outside
document.addEventListener('click', () => {
    document.querySelectorAll('.dropdown').forEach(drop => drop.style.display = 'none');
});





function pastry() {
    window.location.href = "pastry.html";
}

function brownies() {
    window.location.href = "brownies.html";
}

function tart() {
    window.location.href = "tart.html";
}

function teacake() {
    window.location.href = "teacake.html";
}

function cupcake() {
    window.location.href = "cupcake.html";
}

function jarcake() {
    window.location.href = "jarcake.html";
}

function combos() {
    window.location.href = "combos.html";
}

function aboutus() {
    window.location.href = "aboutus.html";
}

function contact() {
    window.location.href = "contact.html";
}



function desserts() {
    window.location.href = "desserts.html";
}


function blogs() {
    window.location.href = "blogs.html";
}


function faq() {
    window.location.href = "faq.html";
}

function privacypolicy() {
    window.location.href = "privacypolicy.html";
}


function homepage() {
    window.location.href = "1st page.html";
}

function tandc() {
    window.location.href = "tandc.html";
}

function refund() {
    window.location.href = "refund.html";
}

function orderonline() {
    window.location.href = "orderonline.html";
}


let openPopup = document.getElementById("openPopup");
openPopup.addEventListener("click", () => {
    let overlay = document.getElementById("overlay");
    let popup = document.getElementById("popup");
    overlay.style.display = "block";
    popup.style.display = "block";

});








// let deliveryBtn = document.getElementById("deliveryBtn");
// let pickupBtn = document.getElementById("pickupBtn");
// let addressLabel = document.getElementById("addressLabel");

// deliveryBtn.addEventListener("click", () => {
//     addressLabel.innerHTML = `
//         Delivery Address <span style="color:#D72D52">*</span>
//         <input type="text" class="full-input"> 
//     `;
//     deliveryBtn.classList.add("active");
//     pickupBtn.classList.remove("active");
// });


// pickupBtn.addEventListener("click", () => {
//     addressLabel.innerHTML = `
//         Pick Up Branch Name <span style="color:#D72D52">*</span>
//         <input type="text" class="full-input">
//     `;
//     pickupBtn.classList.add("active");
//     deliveryBtn.classList.remove("active");
// });










// let submit=document.getElementById("submit");
// submit.addEventListener("click",(e)=>{
//     e.preventDefault();
//     let greetoverlay=document.getElementById("greetoverlay");
//     let greetpopup=document.getElementById("greetpopup");
//     greetoverlay.style.display="block";
//     greetpopup.style.display="block";

// });


// let closebutton=document.getElementById("closebutton");
// closebutton.addEventListener("click",()=>{
// let greetoverlay=document.getElementById("greetoverlay");
//     let greetpopup=document.getElementById("greetpopup");
//     greetoverlay.style.display="none";
//     greetpopup.style.display="none";
// });






// pickupbutton click panrapa lable value change and submit click panrapa thankyou pop code starts here

document.addEventListener("DOMContentLoaded", () => {

    // ===== DELIVERY / PICKUP TOGGLE =====
    const deliveryBtn = document.getElementById("deliveryBtn");
    const pickupBtn = document.getElementById("pickupBtn");
    const addressLabel = document.getElementById("addressLabel");

    if (deliveryBtn && pickupBtn && addressLabel) {

        deliveryBtn.addEventListener("click", () => {
            addressLabel.innerHTML = `
                Delivery Address <span style="color:#D72D52">*</span>
                <input type="text" name="addressInput" id="addressInput">
            `;
            deliveryBtn.classList.add("active");
            pickupBtn.classList.remove("active");
        });

        pickupBtn.addEventListener("click", () => {
            addressLabel.innerHTML = `
                Pick Up Branch Name <span style="color:#D72D52">*</span>
                <input type="text" name="addressInput" id="addressInput">
            `;
            pickupBtn.classList.add("active");
            deliveryBtn.classList.remove("active");
        });
    }

    // ===== THANK YOU POPUP =====
    const submitBtn = document.getElementById("submit");
    const greetoverlay = document.getElementById("greetoverlay");
    const greetpopup = document.getElementById("greetpopup");
    const closebutton = document.getElementById("closebutton");

    if (submitBtn && greetoverlay && greetpopup) {
        submitBtn.addEventListener("click", (e) => {
            e.preventDefault(); // stop form reload
            greetoverlay.style.display = "block";
            greetpopup.style.display = "block";
        });
    }

    if (closebutton) {
        closebutton.addEventListener("click", () => {
            greetoverlay.style.display = "none";
            greetpopup.style.display = "none";
        });
    }

});

// pickupbutton click panrapa lable value change and submit click panrapa thankyou pop code ends here















let closebtn = document.getElementById("closebtn");
closebtn.addEventListener("click", () => {
     let overlay=document.getElementById("overlay");
    let popup=document.getElementById("popup");
    overlay.style.display = "none";
    popup.style.display = "none";
});

// search bar script  starts here

const input = document.getElementById("searchInput");
const dropdown = document.getElementById("searchDropdown");

// Show dropdown on click
input.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.style.display = "grid";
});

// Close when clicking outside
document.addEventListener("click", () => {
    dropdown.style.display = "none";
});

// search bar script  ends here






//log in popup with mobile with number toggle code starts here

const input1 = document.getElementById("userinput");
const withMobile = document.getElementById("withMobile");
const withEmail = document.getElementById("withEmail");

withMobile.addEventListener("click", () => {
    input1.type = "tel";
    input1.placeholder = "Enter Mobile Number";
    withMobile.style.display = "none";
    withEmail.style.display = "block";
    input1.value = "";
});

withEmail.addEventListener("click", () => {
    input1.type = "email";
    input1.placeholder = "Enter Email ID";
    withEmail.style.display = "none";
    withMobile.style.display = "block";
    input1.value = "";
});

//log in popup with mobile with number toggle code ends here



let withbtn = document.getElementById("withbtn");
withbtn.addEventListener("click", () => {
    alert("Otp Sent Successfully");
    setTimeout(() => {
        window.location.href = "aboutus.html";
    }, 1000);
});