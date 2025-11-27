// Initialize Lucide icons
lucide.createIcons();

// Countdown Timer for Admission
function updateCountdown() {
  const countdownElement = document.querySelector(".bg-orange-600 h1");
  if (!countdownElement) return;

  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 19);
  endDate.setHours(15, 33, 0);

  function update() {
    const now = new Date();
    const diff = endDate - now;

    if (diff <= 0) {
      countdownElement.textContent = "Admission Ended";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    countdownElement.textContent = `${days} Days : ${hours} Hrs : ${minutes} Mins : ${seconds} Secs`;
  }

  update();
  setInterval(update, 1000);
}

updateCountdown();  


