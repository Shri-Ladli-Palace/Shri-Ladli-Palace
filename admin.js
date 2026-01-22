// Load bookings from localStorage
const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
const table = document.getElementById("bookingData");

if (bookings.length === 0) {
  table.innerHTML = `
    <tr>
      <td colspan="8">No bookings yet</td>
    </tr>
  `;
}

bookings.forEach(b => {
  table.innerHTML += `
    <tr>
      <td>${b.name}</td>
      <td>${b.mobile}</td>
      <td>${b.guests || "-"}</td>
      <td>${b.checkin || "-"}</td>
      <td>${b.checkout || "-"}</td>
      <td>${b.type}</td>
      <td>${b.payment}</td>
      <td>${b.status}</td>
    </tr>
  `;
});
