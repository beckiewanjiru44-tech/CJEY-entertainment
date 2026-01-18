function selectPackage(packageName) {
  document.getElementById("package").value = packageName;
  document.getElementById("book").scrollIntoView({ behavior: "smooth" });
}

function sendBooking(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const pack = document.getElementById("package").value;
  const details = document.getElementById("details").value;

  const message =
    EVENT BOOKING REQUEST\n\n +
    Name: ${name}\n +
    Email: ${email}\n +
    Phone: ${phone}\n +
    Package: ${pack}\n\n +
    Details:\n${details};

  const whatsappNumber = "254799856406"; // CHANGE THIS

  window.open(
    https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)},
    "_blank"
  );
}