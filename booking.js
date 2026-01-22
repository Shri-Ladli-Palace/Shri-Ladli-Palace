document.getElementById("bookingForm").addEventListener("submit", function(e){
    e.preventDefault();
  
    const name = document.getElementById("name").value;
    const mobile = document.getElementById("mobile").value;
    const guests = document.getElementById("guests").value;
    const checkin = document.getElementById("checkin").value;
    const checkout = document.getElementById("checkout").value;
    const type = document.getElementById("type").value;
    const payment = document.getElementById("payment").value;
  
    const amount = type === "Hall" ? 4999 : 999;
  
    function sendWhatsApp(status){
      const msg =
  `Booking Confirmed ✅
  Name: ${name}
  Mobile: ${mobile}
  Guests: ${guests}
  Check-in: ${checkin}
  Check-out: ${checkout}
  Type: ${type}
  Payment: ${status}`;
  
      window.open(
        `https://wa.me/919258742221?text=${encodeURIComponent(msg)}`,
        "_blank"
      );
    }
  
    // CASH FLOW
    if(payment === "Cash"){
      document.getElementById("result").innerHTML =
        "<h3 style='color:green'>✅ Booking Confirmed (Pay at Hotel)</h3>";
  
      sendWhatsApp("Cash – Pay at Hotel");
    }
  
    // ONLINE PAYMENT FLOW
    else {
      var options = {
        key: "YOUR_RAZORPAY_KEY",   // Razorpay key here
        amount: amount * 100,
        currency: "INR",
        name: "Hotel Vrindavan",
        description: "Booking Payment",
        handler: function () {
          document.getElementById("result").innerHTML =
            "<h3 style='color:green'>✅ Payment Successful</h3>";
  
          sendWhatsApp("Paid Online");
        }
      };
  
      var rzp = new Razorpay(options);
      rzp.open();
    }
  });
  