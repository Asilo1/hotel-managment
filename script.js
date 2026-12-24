/* 1. HTML ELEMENTLARINI TANLASH */

// Xonalar
let roomsList = document.querySelector("#roomsList");
let totalRooms = document.getElementById("totalRooms");
let searchContent = document.getElementById("search");

let openRoomForm = document.getElementById("openRoomForm");
let roomForm = document.getElementById("roomForm");

let roomNumber = document.getElementById("roomNumber");
let roomType = document.getElementById("roomType");
let roomPrice = document.getElementById("roomPrice");
let roomStatus = document.getElementById("roomStatus");

// Xona tahrirlash
let editRoomForm = document.getElementById("editRoomForm");
let editRoomNumber = document.getElementById("editRoomNumber");
let editRoomType = document.getElementById("editRoomType");
let editRoomPrice = document.getElementById("editRoomPrice");
let editRoomStatus = document.getElementById("editRoomStatus");
let cancelEdit = document.getElementById("cancelEdit");

let editingRoomId = null;

// Mehmonlar
let guestList = document.querySelector("#guestsList");
let guestSearch = document.querySelector("#guestSearch");
let openGuestForm = document.querySelector("#openGuestForm");

let addGuests = document.querySelector("#addGuests");
let guestName = document.querySelector("#name");
let guestPhone = document.querySelector("#phonenum");
let guestEmail = document.querySelector("#email");
let guestRegisteredDate = document.querySelector("#registereddate");
let cancelGuest = document.querySelector("#cancel");

// Mehmon tahrirlash
let editGuestForm = document.querySelector("#editGuestForm");
let editGuestName = document.querySelector("#editGuestName");
let editGuestPhone = document.querySelector("#editGuestPhone");
let editGuestEmail = document.querySelector("#editGuestEmail");
let editGuestDate = document.querySelector("#editGuestDate");
let cancelEditGuest = document.querySelector("#cancelEditGuest");

let editGuestId = null;

// Bronlar
let bookingsList = document.querySelector("#bookingsList");
let bookingSearch = document.querySelector("#bookingSearch");
let openBookingForm = document.querySelector("#openBookingForm");
let bookingForm = document.querySelector("#bookingForm");

let bookingGuest = document.querySelector("#bookingGuest");
let bookingRoom = document.querySelector("#bookingRoom");
let checkIn = document.querySelector("#checkIn");
let checkOut = document.querySelector("#checkOut");
let bookingStatus = document.querySelector("#bookingStatus");
let cancelBooking = document.querySelector("#cancelBooking");

// edit bron
let editBookingForm = document.querySelector("#editBookingForm");
let editBookingGuest = document.querySelector("#editBookingGuest");
let editBookingRoom = document.querySelector("#editBookingRoom");
let editCheckIn = document.querySelector("#editCheckIn");
let editCheckOut = document.querySelector("#editCheckOut");
let editBookingStatus = document.querySelector("#editBookingStatus");
let cancelEditBooking = document.querySelector("#cancelEditBooking");

let editBookingId = null;

// Payments
let paymentsList = document.getElementById("paymentsList");
let paymentSearch = document.getElementById("paymentSearch");

let totalPayments = document.getElementById("totalPayments");
let totalIncome = document.getElementById("totalIncome");

let openPaymentForm = document.getElementById("openPaymentForm");
let paymentForm = document.getElementById("paymentForm");

let paymentGuest = document.getElementById("paymentGuest");
let paymentRoom = document.getElementById("paymentRoom");
let paymentAmount = document.getElementById("paymentAmount");
let paymentMethod = document.getElementById("paymentMethod");
let paymentDate = document.getElementById("paymentDate");
let paymentStatus = document.getElementById("paymentStatus");

let cancelPayment = document.getElementById("cancelPayment");

/* 2. API MANZILLARI */

let API = "https://6b2b7d40a06f6c5a277f0396.mockapi.io/rooms";
let guestsAPI = "https://6b2b7d40a06f6c5a277f0396.mockapi.io/guests";
let bookingsAPI = "https://6b2cce8c8ba0cd654a3f4f96.mockapi.io/bookings";
let paymentsAPI = "https://6b2cce8c8ba0cd654a3f4f96.mockapi.io/payments";

/* 3. XONALARNI OLISH */

async function getRooms() {
  try {
    let res = await fetch(API);
    let data = await res.json();

    totalRooms.textContent = data.length;

    renderRooms(data);
  } catch (err) {
    console.log(err.message);
  }
}

/* 4. XONALARNI EKRANGA CHIQARISH */

function renderRooms(rooms) {
  roomsList.innerHTML = "";

  rooms.forEach((item) => {
    let room_status = document.createElement("div");
    room_status.classList.add("room-card");

    room_status.innerHTML = `
      <h3>${item.roomNumber}</h3>
      <p>Xona turi: ${item.type}</p>
      <p>Narxi: ${item.price.toLocaleString()} so'm</p>
      <p>Holati: ${item.status}</p>
      <button class="deleteRoom">O'chirish</button>
      <button class="editRoom">Tahrirlash</button>
    `;

    // DELETE
    let deleteBtn = room_status.querySelector(".deleteRoom");

    deleteBtn.addEventListener("click", async () => {
      try {
        await fetch(API + "/" + item.id, {
          method: "DELETE",
        });

        await getRooms();
      } catch (err) {
        console.log(err.message);
      }
    });

    // EDIT
    let editBtn = room_status.querySelector(".editRoom");

    editBtn.addEventListener("click", () => {
      editRoomForm.style.display = "block";

      editRoomNumber.value = item.roomNumber;
      editRoomType.value = item.type;
      editRoomPrice.value = item.price;
      editRoomStatus.value = item.status;

      editingRoomId = item.id;
    });

    roomsList.append(room_status);
  });
}

/* 5. XONALARNI QIDIRISH */

searchContent.addEventListener("input", async () => {
  try {
    let res = await fetch(API);
    let data = await res.json();

    let searchValue = searchContent.value.trim();

    let filteredRooms = data.filter((item) => {
      return String(item.roomNumber).includes(searchValue);
    });

    renderRooms(filteredRooms);
  } catch (err) {
    console.log(err.message);
  }
});

/* 6. XONANI TAHRIRLASH */

editRoomForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  let updatedRoom = {
    roomNumber: Number(editRoomNumber.value),
    type: editRoomType.value,
    price: Number(editRoomPrice.value),
    status: editRoomStatus.value,
  };

  try {
    await fetch(API + "/" + editingRoomId, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedRoom),
    });

    editRoomForm.style.display = "none";
    await getRooms();
  } catch (err) {
    console.log(err.message);
  }
});

cancelEdit.addEventListener("click", () => {
  editRoomForm.style.display = "none";
});

/* 7. XONA QO'SHISH */

roomForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  let newRoom = {
    roomNumber: Number(roomNumber.value),
    type: roomType.value,
    price: Number(roomPrice.value),
    status: roomStatus.value,
  };

  try {
    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newRoom),
    });

    await getRooms();

    roomForm.reset();
    roomForm.style.display = "none";
  } catch (err) {
    console.log(err.message);
  }
});

openRoomForm.addEventListener("click", () => {
  roomForm.style.display = roomForm.style.display === "none" ? "block" : "none";
});

/* 8. MEHMONLARNI OLISH */

async function getGuests() {
  try {
    let res = await fetch(guestsAPI);
    let data = await res.json();

    renderGuests(data);
  } catch (err) {
    console.log(err.message);
  }
}

/* 9. MEHMONLARNI EKRANGA CHIQARISH */

function renderGuests(guests) {
  guestList.innerHTML = "";

  guests.forEach((item) => {
    let guestCard = document.createElement("div");
    guestCard.classList.add("guest-card");

    guestCard.innerHTML = `
      <h3>${item.name}</h3>
      <p><strong>Telefon:</strong> ${item.phone}</p>
      <p><strong>Email:</strong> ${item.email}</p>
      <p><strong>Ro'yxatdan o'tgan sana:</strong> ${item.registeredDate}</p>
      <button class="deleteGuest">O'chirish</button>
      <button class="editGuest">Tahrirlash</button>
    `;

    // EDIT
    let editGuestBtn = guestCard.querySelector(".editGuest");

    editGuestBtn.addEventListener("click", () => {
      editGuestName.value = item.name;
      editGuestPhone.value = item.phone;
      editGuestEmail.value = item.email;
      editGuestDate.value = item.registeredDate;

      editGuestId = item.id;
      editGuestForm.style.display = "block";
    });

    // DELETE
    let deleteGuestBtn = guestCard.querySelector(".deleteGuest");

    deleteGuestBtn.addEventListener("click", async () => {
      try {
        await fetch(guestsAPI + "/" + item.id, {
          method: "DELETE",
        });

        await getGuests();
      } catch (err) {
        console.log(err.message);
      }
    });

    guestList.append(guestCard);
  });
}

/* 10. MEHMON QIDIRISH */

guestSearch.addEventListener("input", async () => {
  try {
    let res = await fetch(guestsAPI);
    let data = await res.json();

    let searchValue = guestSearch.value.trim().toLowerCase();

    let filteredGuests = data.filter((item) => {
      return (
        item.name.toLowerCase().includes(searchValue) ||
        String(item.phone).includes(searchValue)
      );
    });

    renderGuests(filteredGuests);
  } catch (err) {
    console.log(err.message);
  }
});

/* 11. MEHMON QO'SHISH FORMASI */

openGuestForm.addEventListener("click", () => {
  addGuests.style.display = "flex";
});

cancelGuest.addEventListener("click", () => {
  addGuests.style.display = "none";
});

addGuests.addEventListener("submit", async (e) => {
  e.preventDefault();

  let newGuest = {
    name: guestName.value,
    phone: guestPhone.value,
    email: guestEmail.value,
    registeredDate: guestRegisteredDate.value,
  };

  try {
    await fetch(guestsAPI, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newGuest),
    });

    await getGuests();

    addGuests.reset();
    addGuests.style.display = "none";
  } catch (err) {
    console.log(err.message);
  }
});

/* 12. MEHMONNI TAHRIRLASH */

editGuestForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  let updatedGuest = {
    name: editGuestName.value,
    phone: editGuestPhone.value,
    email: editGuestEmail.value,
    registeredDate: editGuestDate.value,
  };

  try {
    await fetch(guestsAPI + "/" + editGuestId, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedGuest),
    });

    await getGuests();

    editGuestForm.reset();
    editGuestForm.style.display = "none";
    editGuestId = null;
  } catch (err) {
    console.log(err.message);
  }
});

/* 13. MEHMON TAHRIRLASHNI BEKOR QILISH */

cancelEditGuest.addEventListener("click", () => {
  editGuestForm.style.display = "none";
  editGuestForm.reset();
  editGuestId = null;
});

/* 14. ISHGA TUSHIRISH */

getRooms();
getGuests();

// Bronlar

function renderBookings(data) {
  bookingsList.innerHTML = "";

  data.forEach((item) => {
    let bookingCard = document.createElement("div");
    bookingCard.classList.add("booking-card");

    bookingCard.innerHTML = `
      <h3>${item.guestName}</h3>
      <p><strong>Xona raqami:</strong> ${item.roomNumber}</p>
      <p><strong>Kelish sanasi:</strong> ${item.checkIn}</p>
      <p><strong>Ketish sanasi:</strong> ${item.checkOut}</p>
      <p><strong>Bron holati:</strong> ${item.status}</p>
      <button class="delete-booking" data-id="${item.id}">O'chirish</button>
      <button class="edit-booking" data-id="${item.id}">Tahrirlash</button>
    `;

    bookingsList.append(bookingCard);
  });
}

// Barcha bronlarni olish
async function getBookings() {
  try {
    let res = await fetch(bookingsAPI);
    let data = await res.json();

    renderBookings(data);
  } catch (err) {
    console.log(err.message);
  }
}

getBookings();

// SEARCH
bookingSearch.addEventListener("input", async () => {
  let searchValue = bookingSearch.value.toLowerCase().trim();

  try {
    let res = await fetch(bookingsAPI);
    let data = await res.json();

    let filteredBookings = data.filter((item) => {
      return (
        item.guestName.toLowerCase().includes(searchValue) ||
        String(item.roomNumber).includes(searchValue)
      );
    });

    renderBookings(filteredBookings);
  } catch (err) {
    console.log(err.message);
  }
});

// Bron qo'shish formasini ochish
openBookingForm.addEventListener("click", () => {
  bookingForm.style.display = "flex";
  bookingForm.reset();
});

// Bron qo'shishni bekor qilish
cancelBooking.addEventListener("click", () => {
  bookingForm.style.display = "none";
  bookingForm.reset();
});

// Bron qo'shish
bookingForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  let newBooking = {
    guestName: bookingGuest.value,
    roomNumber: Number(bookingRoom.value),
    checkIn: checkIn.value,
    checkOut: checkOut.value,
    status: bookingStatus.value,
  };

  try {
    await fetch(bookingsAPI, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newBooking),
    });

    await getBookings();

    bookingForm.reset();
    bookingForm.style.display = "none";
  } catch (error) {
    console.log(error.message);
  }
});

// Bronni o'chirish va tahrirlash
bookingsList.addEventListener("click", async (e) => {
  // DELETE
  if (e.target.classList.contains("delete-booking")) {
    let id = e.target.dataset.id;

    try {
      await fetch(bookingsAPI + "/" + id, {
        method: "DELETE",
      });

      await getBookings();
    } catch (error) {
      console.log(error.message);
    }
  }

  // EDIT
  if (e.target.classList.contains("edit-booking")) {
    let editId = e.target.dataset.id;

    try {
      let res = await fetch(bookingsAPI + "/" + editId);
      let data = await res.json();

      editBookingId = data.id;

      editBookingGuest.value = data.guestName;
      editBookingRoom.value = data.roomNumber;
      editCheckIn.value = data.checkIn;
      editCheckOut.value = data.checkOut;
      editBookingStatus.value = data.status;

      editBookingForm.style.display = "block";
    } catch (err) {
      console.log(err.message);
    }
  }
});

// PUT - bronni tahrirlash
editBookingForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  let updatedBooking = {
    guestName: editBookingGuest.value,
    roomNumber: Number(editBookingRoom.value),
    checkIn: editCheckIn.value,
    checkOut: editCheckOut.value,
    status: editBookingStatus.value,
  };

  try {
    await fetch(bookingsAPI + "/" + editBookingId, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedBooking),
    });

    await getBookings();

    editBookingForm.reset();
    editBookingForm.style.display = "none";
    editBookingId = null;
  } catch (err) {
    console.log(err.message);
  }
});

// Tahrirlashni bekor qilish
cancelEditBooking.addEventListener("click", () => {
  editBookingForm.reset();
  editBookingForm.style.display = "none";
  editBookingId = null;
});

// To'lovlar

async function getPayments() {
  try {
    let res = await fetch(paymentsAPI);
    let data = await res.json();

    paymentsList.innerHTML = "";
    totalPayments.textContent = data.length;
    let income = data.reduce((total, item) => {
      if (item.status === "To'landi") {
        return total + Number(item.amount);
      } else {
        return total;
      }
    }, 0);

    totalIncome.textContent = income.toLocaleString("uz-UZ") + " so'm";

    data.forEach((item, index) => {
      let paymentCard = document.createElement("div");
      paymentCard.classList.add("payment-card");
      paymentCard.innerHTML = `
  <h3>${item.guestName}</h3>
  <p><strong>Xona:</strong> ${item.roomNumber}</p>
  <p><strong>Summa:</strong> ${item.amount.toLocaleString("uz-UZ")} so'm</p>
  <p><strong>To'lov usuli:</strong> ${item.paymentMethod}</p>
  <p><strong>Sana:</strong> ${item.date}</p>
  <p><strong>Holat:</strong> ${item.status}</p>
`;

      paymentsList.append(paymentCard);
    });
  } catch (error) {
    console.log(error.message);
  }
  getPayments();
}


openPaymentForm.addEventListener("click",  () =>{
 
  paymentForm.style.display = "flex"

})

cancelPayment.addEventListener("click", () => {
  paymentForm.style.display = "none";
});

paymentForm.addEventListener("submit", async (e) => {
  e.preventDefault()
   let newPayment = {
    guestName: paymentGuest.value,
    roomNumber: Number(paymentRoom.value),
    amount: Number(paymentAmount.value),
    paymentMethod: paymentMethod.value,
    date: paymentDate.value,
    status: paymentStatus.value
  };

   try {
    await fetch(paymentsAPI, {
    method:"POST",
    headers:{"Content-Type": "application/json"},
    body:JSON.stringify(newPayment)
  })
  
  await getPayments();
  paymentForm.style.display = "none"

   } catch (error) {
    console.log(error.message);
    
   }
})