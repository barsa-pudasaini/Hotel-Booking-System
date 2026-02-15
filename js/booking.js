const h = JSON.parse(localStorage.getItem("selectedHotel"));
if (h) {
    img.src = h.image;
    name.innerText = h.name + " – " + h.location;
    desc.innerText = h.desc;
    price.innerText = "$" + h.price + " / night";
}

function bookNow() {
    const b = JSON.parse(localStorage.getItem("bookings")) || [];
    b.push(h);
    localStorage.setItem("bookings", JSON.stringify(b));
    alert(["Yuppieee 🎉", "Booked 🥂", "Success ✨", "Enjoy your stay 🏨"][Math.floor(Math.random() * 4)]);
}
