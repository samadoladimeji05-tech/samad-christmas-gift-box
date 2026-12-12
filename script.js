
function copyAccount() {
  const accountNumber = "9128594759";

  if (navigator.clipboard) {
    navigator.clipboard.writeText(accountNumber)
      .then(() => alert("Account number copied!"))
      .catch(() => alert("Copy manually: " + accountNumber));
  } else {
    alert("Copy manually: " + accountNumber);
  }
}

function sendMessage() {
  const sender = document.getElementById("sender").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!sender || !message) {
    alert("Please enter your name and message.");
    return;
  }

  const phoneNumber = "2347066137552";

  const text = "Hello Samad! My name is " + sender +
    ". My Christmas message: " + message;

  const whatsappLink =
    "https://wa.me/" + phoneNumber +
    "?text=" + encodeURIComponent(text);

  window.location.href = whatsappLink;
}
