
const form = document.getElementById("bookingForm");
const message = document.getElementById("message");
const bookingList = document.getElementById("bookingList");

// Booking form
if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const date = document.getElementById("date").value;
        const people = document.getElementById("people").value;

        const nameCheck = /^[A-Za-z ]{3,}$/;
        const emailCheck = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneCheck = /^[0-9]{9,15}$/;

        if (!nameCheck.test(name)) {
            message.innerHTML = "Please enter a valid name.";
            message.style.color = "red";
            return;
        }

        if (!emailCheck.test(email)) {
            message.innerHTML = "Please enter a valid email.";
            message.style.color = "red";
            return;
        }

        if (!phoneCheck.test(phone)) {
            message.innerHTML = "Please enter a valid phone number.";
            message.style.color = "red";
            return;
        }

        const booking = {
            name: name,
            email: email,
            phone: phone,
            date: date,
            people: people
        };

        let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

        bookings.push(booking);

        localStorage.setItem("bookings", JSON.stringify(bookings));

        message.innerHTML = "Booking saved successfully!";
        message.style.color = "green";

        form.reset();

        showBookings();

    });

}

// Show saved bookings
function showBookings() {

    if (!bookingList) {
        return;
    }

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    bookingList.innerHTML = "";

    bookings.forEach(function(booking) {

        bookingList.innerHTML += `
            <div class="card p-3 mb-3">
                <h5>${booking.name}</h5>
                <p>Email: ${booking.email}</p>
                <p>Phone: ${booking.phone}</p>
                <p>Date: ${booking.date}</p>
                <p>People: ${booking.people}</p>
            </div>
        `;

    });

}

showBookings();

// Menu Search
const searchInput = document.getElementById("menuSearch");

if (searchInput) {

    searchInput.addEventListener("input", function() {

        const searchValue = searchInput.value.toLowerCase();

        const cards = document.querySelectorAll(".col-md-4");

        cards.forEach(function(card) {

            const title = card.querySelector("h5");

            if (title && title.textContent.toLowerCase().includes(searchValue)) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });

    });

}
