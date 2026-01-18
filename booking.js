document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("bookingForm");
  const alertBox = document.getElementById("successAlert");
  const okBtn = document.getElementById("okBtn");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const pack = document.getElementById("package").value;
    const details = document.getElementById("details").value;

    const message =
`EVENT BOOKING REQUEST

Name: ${name}
Email: ${email}
Phone: ${phone}
Package: ${pack}
Details: ${details}`;

    /* SHOW ALERT FIRST */
    alertBox.style.display = "flex";

    /* WAIT — THEN OPEN EMAIL & WHATSAPP */
    okBtn.onclick = () => {
      alertBox.style.display = "none";

      window.location.href =
        mailto:beckiewanjiru44@gmail.com?subject=Event Booking&body=${encodeURIComponent(message)};

      setTimeout(() => {
        window.open(
          https://wa.me/254111212054?text=${encodeURIComponent(message)},
          "_blank"
        );
      }, 800);

      form.reset();
    };
  });
});