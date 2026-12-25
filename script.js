
/* 1. HTML ELEMENTLARINI TANLASH */

// Xonalar
let roomsList = document.getElementById("roomsList");
let totalRooms = document.getElementById("totalRooms");
let searchContent = document.getElementById("search");

let openRoomForm = document.getElementById("openRoomForm");
let roomForm = document.getElementById("roomForm");
let cancelRoom = document.getElementById("cancelRoom");

let roomNumber = document.getElementById("roomNumber");
let roomType = document.getElementById("roomType");
let roomPrice = document.getElementById("roomPrice");
let roomStatus = document.getElementById("roomStatus");

let editRoomForm = document.getElementById("editRoomForm");
let editRoomNumber = document.getElementById("editRoomNumber");
let editRoomType = document.getElementById("editRoomType");
let editRoomPrice = document.getElementById("editRoomPrice");
let editRoomStatus = document.getElementById("editRoomStatus");
let cancelEdit = document.getElementById("cancelEdit");

let editingRoomId = null;

// Mehmonlar
let guestList = document.getElementById("guestsList");
let guestSearch = document.getElementById("guestSearch");
let openGuestForm = document.getElementById("openGuestForm");

let addGuests = document.getElementById("addGuests");
let guestName = document.getElementById("name");
let guestPhone = document.getElementById("phonenum");
let guestEmail = document.getElementById("email");
let guestRegisteredDate = document.getElementById("registereddate");
let cancelGuest = document.getElementById("cancel");

let editGuestForm = document.getElementById("editGuestForm");
let editGuestName = document.getElementById("editGuestName");
let editGuestPhone = document.getElementById("editGuestPhone");
let editGuestEmail = document.getElementById("editGuestEmail");
let editGuestDate = document.getElementById("editGuestDate");
let cancelEditGuest = document.getElementById("cancelEditGuest");

let editGuestId = null;

// Bronlar
let bookingsList = document.getElementById("bookingsList");
let bookingSearch = document.getElementById("bookingSearch");
let openBookingForm = document.getElementById("openBookingForm");
let bookingForm = document.getElementById("bookingForm");

let bookingGuest = document.getElementById("bookingGuest");
let bookingRoom = document.getElementById("bookingRoom");
let checkIn = document.getElementById("checkIn");
let checkOut = document.getElementById("checkOut");
let bookingStatus = document.getElementById("bookingStatus");
let cancelBooking = document.getElementById("cancelBooking");

let editBookingForm = document.getElementById("editBookingForm");
let editBookingGuest = document.getElementById("editBookingGuest");
let editBookingRoom = document.getElementById("editBookingRoom");
let editCheckIn = document.getElementById("editCheckIn");
let editCheckOut = document.getElementById("editCheckOut");
let editBookingStatus = document.getElementById("editBookingStatus");
let cancelEditBooking = document.getElementById("cancelEditBooking");

let editBookingId = null;

// To'lovlar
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

let editPaymentForm = document.getElementById("editPaymentForm");
let editPaymentGuest = document.getElementById("editPaymentGuest");
let editPaymentRoom = document.getElementById("editPaymentRoom");
let editPaymentAmount = document.getElementById("editPaymentAmount");
let editPaymentMethod = document.getElementById("editPaymentMethod");
let editPaymentDate = document.getElementById("editPaymentDate");
let editPaymentStatus = document.getElementById("editPaymentStatus");
let cancelEditPayment = document.getElementById("cancelEditPayment");

let editingPaymentId = null;




let totalGuests = document.getElementById("totalGuests")
let totalBookings = document.getElementById("totalBookings")


let phoneError = document.getElementById("phoneError");
 

/* 2. API MANZILLARI */

let API = "https://6b2b7d40a06f6c5a277f0396.mockapi.io/rooms";
let guestsAPI = "https://6b2b7d40a06f6c5a277f0396.mockapi.io/guests";
let bookingsAPI = "https://6b2cce8c8ba0cd654a3f4f96.mockapi.io/bookings";
let paymentsAPI = "https://6b2cce8c8ba0cd654a3f4f96.mockapi.io/payments";


/* 3. XONALAR */

// Xonalarni olish
async function getRooms() {
  try {
    let res = await fetch(API);
    let data = await res.json();

    totalRooms.textContent = data.length;

    let searchValue = searchContent.value.trim().toLowerCase();

    let filteredRooms = data.filter((item) => {
      return String(item.roomNumber).includes(searchValue);
    });

    renderRooms(filteredRooms);
  } catch (error) {
    console.log(error.message);
  }
}

// Xonalarni chiqarish
function renderRooms(rooms) {
  roomsList.innerHTML = "";

  rooms.forEach((item) => {
    let roomCard = document.createElement("div");
    roomCard.classList.add("room-card");

    roomCard.innerHTML = `
      <h3>${item.roomNumber}</h3>
      <p>Xona turi: ${item.type}</p>
      <p>Narxi: ${Number(item.price).toLocaleString("uz-UZ")} so'm</p>
      <p>Holati: ${item.status}</p>
      <button class="deleteRoom">O'chirish</button>
      <button class="editRoom">Tahrirlash</button>
    `;

    let deleteBtn = roomCard.querySelector(".deleteRoom");

    deleteBtn.addEventListener("click", async () => {
      try {
        await fetch(API + "/" + item.id, {
          method: "DELETE"
        });

        await getRooms();
      } catch (error) {
        console.log(error.message);
      }
    });

    let editBtn = roomCard.querySelector(".editRoom");

    editBtn.addEventListener("click", () => {
      editRoomNumber.value = item.roomNumber;
      editRoomType.value = item.type;
      editRoomPrice.value = item.price;
      editRoomStatus.value = item.status;

      editingRoomId = item.id;
      editRoomForm.style.display = "block";
    });

    roomsList.append(roomCard);
  });
}

// Xona qidirish
searchContent.addEventListener("input", () => {
  getRooms();
});

// Xona qo'shish formasini ochish
openRoomForm.addEventListener("click", () => {
  roomForm.style.display = "flex";
});

// Xona qo'shishni bekor qilish
cancelRoom.addEventListener("click", () => {
  roomForm.reset();
  roomForm.style.display = "none";
});

// Xona qo'shish
roomForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  let newRoom = {
    roomNumber: Number(roomNumber.value),
    type: roomType.value,
    price: Number(roomPrice.value),
    status: roomStatus.value
  };

  try {
    let res = await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newRoom)
    });

    if (!res.ok) {
      throw new Error("Xona qo'shilmadi");
    }

    roomForm.reset();
    roomForm.style.display = "none";

    await getRooms();
  } catch (error) {
    console.log(error.message);
  }
});

// Xonani tahrirlash
editRoomForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  let updatedRoom = {
    roomNumber: Number(editRoomNumber.value),
    type: editRoomType.value,
    price: Number(editRoomPrice.value),
    status: editRoomStatus.value
  };

  try {
    let res = await fetch(API + "/" + editingRoomId, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedRoom)
    });

    if (!res.ok) {
      throw new Error("Xona tahrirlanmadi");
    }

    editRoomForm.reset();
    editRoomForm.style.display = "none";
    editingRoomId = null;

    await getRooms();
  } catch (error) {
    console.log(error.message);
  }
});

// Xona tahrirlashni bekor qilish
cancelEdit.addEventListener("click", () => {
  editRoomForm.reset();
  editRoomForm.style.display = "none";
  editingRoomId = null;
});


/* 4. MEHMONLAR */

// Mehmonlarni olish
async function getGuests() {
  try {
    let res = await fetch(guestsAPI);
    let data = await res.json();
    totalGuests.textContent = data.length;

    let searchValue = guestSearch.value.trim().toLowerCase();

    let filteredGuests = data.filter((item) => {
      return (
        item.name.toLowerCase().includes(searchValue) ||
        String(item.phone).includes(searchValue)
      );
    });

    renderGuests(filteredGuests);
  } catch (error) {
    console.log(error.message);
  }
}

// Mehmonlarni chiqarish
function renderGuests(guests) {
  guestList.innerHTML = "";

  guests.forEach((item) => {
    let guestCard = document.createElement("div");
    guestCard.classList.add("guest-card");

    guestCard.innerHTML = `
      <h3>${item.name}</h3>
      <p><strong>Telefon:</strong> ${item.phone}</p>
      <p><strong>Email:</strong> ${item.email || "-"}</p>
      <p><strong>Ro'yxatdan o'tgan sana:</strong> ${item.registeredDate}</p>
      <button class="deleteGuest">O'chirish</button>
      <button class="editGuest">Tahrirlash</button>
    `;

    let editBtn = guestCard.querySelector(".editGuest");

    editBtn.addEventListener("click", () => {
      editGuestName.value = item.name;
      editGuestPhone.value = item.phone;
      editGuestEmail.value = item.email;
      editGuestDate.value = item.registeredDate;

      editGuestId = item.id;
      editGuestForm.style.display = "block";
    });

    let deleteBtn = guestCard.querySelector(".deleteGuest");

    deleteBtn.addEventListener("click", async () => {
      try {
        await fetch(guestsAPI + "/" + item.id, {
          method: "DELETE"
        });

        await getGuests();
      } catch (error) {
        console.log(error.message);
      }
    });

    guestList.append(guestCard);
  });
}

// Mehmon qidirish
guestSearch.addEventListener("input", () => {
  getGuests();
});

// Mehmon qo'shish formasini ochish
openGuestForm.addEventListener("click", () => {
  addGuests.style.display = "flex";
});

// Mehmon qo'shishni bekor qilish
cancelGuest.addEventListener("click", () => {
  addGuests.reset();
  addGuests.style.display = "none";
});

// Mehmon qo'shish
addGuests.addEventListener("submit", async (e) => {
  e.preventDefault();
 
  let phone = guestPhone.value.trim();
  let newGuest = {
    name: guestName.value,
    phone: guestPhone.value,
    email: guestEmail.value,
    registeredDate: guestRegisteredDate.value
  };
if (!phone.startsWith("+998") || phone.length !== 13) {
  phoneError.textContent = "Nomer +998 bilan boshlanishi va 13 ta belgidan iborat bo‘lishi kerak";
  return;
}
  try {
    let res = await fetch(guestsAPI, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newGuest)
    });

    if (!res.ok) {
      throw new Error("Mehmon qo'shilmadi");
    }

    addGuests.reset();
    addGuests.style.display = "none";

    await getGuests();
  } catch (error) {
    console.log(error.message);
  }
});

// Mehmonni tahrirlash
editGuestForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  let updatedGuest = {
    name: editGuestName.value,
    phone: editGuestPhone.value,
    email: editGuestEmail.value,
    registeredDate: editGuestDate.value
  };

  try {
    let res = await fetch(guestsAPI + "/" + editGuestId, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedGuest)
    });

    if (!res.ok) {
      throw new Error("Mehmon tahrirlanmadi");
    }

    editGuestForm.reset();
    editGuestForm.style.display = "none";
    editGuestId = null;

    await getGuests();
  } catch (error) {
    console.log(error.message);
  }
});

// Mehmon tahrirlashni bekor qilish
cancelEditGuest.addEventListener("click", () => {
  editGuestForm.reset();
  editGuestForm.style.display = "none";
  editGuestId = null;
});


/* 5. BRONLAR */

// Bronlarni olish
async function getBookings() {
  try {
    let res = await fetch(bookingsAPI);
    let data = await res.json();
    totalBookings.textContent = data.length;

    let searchValue = bookingSearch.value.trim().toLowerCase();

    let filteredBookings = data.filter((item) => {
      return (
        item.guestName.toLowerCase().includes(searchValue) ||
        String(item.roomNumber).includes(searchValue)
      );
    });

    renderBookings(filteredBookings);
  } catch (error) {
    console.log(error.message);
  }
}

// Bronlarni chiqarish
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

// Bron qidirish
bookingSearch.addEventListener("input", () => {
  getBookings();
});

// Bron qo'shish formasini ochish
openBookingForm.addEventListener("click", () => {
  bookingForm.reset();
  bookingForm.style.display = "flex";
});

// Bron qo'shishni bekor qilish
cancelBooking.addEventListener("click", () => {
  bookingForm.reset();
  bookingForm.style.display = "none";
});

// Bron qo'shish
bookingForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  let newBooking = {
    guestName: bookingGuest.value,
    roomNumber: Number(bookingRoom.value),
    checkIn: checkIn.value,
    checkOut: checkOut.value,
    status: bookingStatus.value
  };

  try {
    let res = await fetch(bookingsAPI, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newBooking)
    });

    if (!res.ok) {
      throw new Error("Bron qo'shilmadi");
    }

    bookingForm.reset();
    bookingForm.style.display = "none";

    await getBookings();
  } catch (error) {
    console.log(error.message);
  }
});

// Bronlarni o'chirish va tahrirlash
bookingsList.addEventListener("click", async (e) => {
  let id = e.target.dataset.id;

  // DELETE
  if (e.target.classList.contains("delete-booking")) {
    try {
      let res = await fetch(bookingsAPI + "/" + id, {
        method: "DELETE"
      });

      if (!res.ok) {
        throw new Error("Bron o'chirilmadi");
      }

      await getBookings();
    } catch (error) {
      console.log(error.message);
    }
  }

  // EDIT
  if (e.target.classList.contains("edit-booking")) {
    try {
      let res = await fetch(bookingsAPI + "/" + id);
      let data = await res.json();

      editBookingId = data.id;

      editBookingGuest.value = data.guestName;
      editBookingRoom.value = data.roomNumber;
      editCheckIn.value = data.checkIn;
      editCheckOut.value = data.checkOut;
      editBookingStatus.value = data.status;

      bookingForm.style.display = "none";
      editBookingForm.style.display = "flex";
    } catch (error) {
      console.log(error.message);
    }
  }
});

// Bronni tahrirlash
editBookingForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  let updatedBooking = {
    guestName: editBookingGuest.value,
    roomNumber: Number(editBookingRoom.value),
    checkIn: editCheckIn.value,
    checkOut: editCheckOut.value,
    status: editBookingStatus.value
  };

  try {
    let res = await fetch(bookingsAPI + "/" + editBookingId, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedBooking)
    });

    if (!res.ok) {
      throw new Error("Bron tahrirlanmadi");
    }

    editBookingForm.reset();
    editBookingForm.style.display = "none";
    editBookingId = null;

    await getBookings();
  } catch (error) {
    console.log(error.message);
  }
});

// Bron tahrirlashni bekor qilish
cancelEditBooking.addEventListener("click", () => {
  editBookingForm.reset();
  editBookingForm.style.display = "none";
  editBookingId = null;
});


/* 6. TO'LOVLAR */

// To'lovlarni olish
async function getPayments() {
  try {
    let res = await fetch(paymentsAPI);
    let data = await res.json();

    totalPayments.textContent = data.length;

    let income = data.reduce((total, item) => {
      if (item.status === "To'landi") {
        return total + Number(item.amount);
      }

      return total;
    }, 0);

    totalIncome.textContent = income.toLocaleString("uz-UZ") + " so'm";

    let searchValue = paymentSearch.value.trim().toLowerCase();

    let filteredPayments = data.filter((item) => {
      return (
        item.guestName.toLowerCase().includes(searchValue) ||
        String(item.roomNumber).includes(searchValue)
      );
    });

    renderPayments(filteredPayments);
  } catch (error) {
    console.log(error.message);
  }
}

// To'lovlarni chiqarish
function renderPayments(data) {
  paymentsList.innerHTML = "";

  data.forEach((item) => {
    let paymentCard = document.createElement("div");
    paymentCard.classList.add("payment-card");

    paymentCard.innerHTML = `
      <h3>${item.guestName}</h3>
      <p><strong>Xona:</strong> ${item.roomNumber}</p>
      <p><strong>Summa:</strong> ${Number(item.amount).toLocaleString("uz-UZ")} so'm</p>
      <p><strong>To'lov usuli:</strong> ${item.paymentMethod}</p>
      <p><strong>Sana:</strong> ${item.date}</p>
      <p><strong>Holat:</strong> ${item.status}</p>
      <button class="delete-payment" data-id="${item.id}">O'chirish</button>
      <button class="edit-payment" data-id="${item.id}">Tahrirlash</button>
    `;

    paymentsList.append(paymentCard);
  });
}

// To'lov qidirish
paymentSearch.addEventListener("input", () => {
  getPayments();
});

// To'lov qo'shish formasini ochish
openPaymentForm.addEventListener("click", () => {
  paymentForm.reset();
  paymentForm.style.display = "flex";
  editPaymentForm.style.display = "none";
});

// To'lov qo'shishni bekor qilish
cancelPayment.addEventListener("click", () => {
  paymentForm.reset();
  paymentForm.style.display = "none";
});

// To'lov qo'shish
paymentForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  let newPayment = {
    guestName: paymentGuest.value,
    roomNumber: Number(paymentRoom.value),
    amount: Number(paymentAmount.value),
    paymentMethod: paymentMethod.value,
    date: paymentDate.value,
    status: paymentStatus.value
  };

  try {
    let res = await fetch(paymentsAPI, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newPayment)
    });

    if (!res.ok) {
      throw new Error("To'lov qo'shilmadi");
    }

    paymentForm.reset();
    paymentForm.style.display = "none";

    await getPayments();
  } catch (error) {
    console.log(error.message);
  }
});

// To'lovlarni o'chirish va tahrirlash
paymentsList.addEventListener("click", async (e) => {
  let id = e.target.dataset.id;

  // DELETE
  if (e.target.classList.contains("delete-payment")) {
    try {
      let res = await fetch(paymentsAPI + "/" + id, {
        method: "DELETE"
      });

      if (!res.ok) {
        throw new Error("To'lov o'chirilmadi");
      }

      await getPayments();
    } catch (error) {
      console.log(error.message);
    }
  }

  // EDIT
  if (e.target.classList.contains("edit-payment")) {
    try {
      let res = await fetch(paymentsAPI + "/" + id);
      let data = await res.json();

      editingPaymentId = data.id;

      editPaymentGuest.value = data.guestName;
      editPaymentRoom.value = data.roomNumber;
      editPaymentAmount.value = data.amount;
      editPaymentMethod.value = data.paymentMethod;
      editPaymentDate.value = data.date;
      editPaymentStatus.value = data.status;

      paymentForm.style.display = "none";
      editPaymentForm.style.display = "flex";
    } catch (error) {
      console.log(error.message);
    }
  }
});

// To'lovni tahrirlash
editPaymentForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  let updatedPayment = {
    guestName: editPaymentGuest.value,
    roomNumber: Number(editPaymentRoom.value),
    amount: Number(editPaymentAmount.value),
    paymentMethod: editPaymentMethod.value,
    date: editPaymentDate.value,
    status: editPaymentStatus.value
  };

  try {
    let res = await fetch(paymentsAPI + "/" + editingPaymentId, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedPayment)
    });

    if (!res.ok) {
      throw new Error("To'lov tahrirlanmadi");
    }

    editPaymentForm.reset();
    editPaymentForm.style.display = "none";
    editingPaymentId = null;

    await getPayments();
  } catch (error) {
    console.log(error.message);
  }
});

// To'lov tahrirlashni bekor qilish
cancelEditPayment.addEventListener("click", () => {
  editPaymentForm.reset();
  editPaymentForm.style.display = "none";
  editingPaymentId = null;
});


/* 7. SAYTNI ISHGA TUSHIRISH */

getRooms();
getGuests();
getBookings();
getPayments();
