let earning = 0;          // User earnings
let isApproved = false;   // Deposit approval

// Submit deposit screenshot
function submitDeposit() {
    let fileInput = document.getElementById("screenshot");
    let file = fileInput.files[0];

    if (!file) {
        alert("Please upload a deposit screenshot first!");
        return;
    }

    alert("Screenshot submitted successfully! Verifying...");

    // Simulate approval after 2 seconds
    setTimeout(() => {
        isApproved = true;
        alert("Deposit approved! You can now watch ads.");
        // Optional: highlight ads section visually
        document.getElementById("ads").style.border = "2px solid gold";
        document.getElementById("ads").style.padding = "25px";
    }, 2000);
}

// Watch ad function
function watchAd(adPage) {
    if (!isApproved) {
        alert("You must deposit first to unlock ads!");
        return;
    }

    // Open ad in new window
    let adWindow = window.open(adPage, "_blank", "width=500,height=400");

    // Check every second if ad window is closed
    let timer = setInterval(() => {
        if (adWindow.closed) {
            clearInterval(timer);

            // Add earnings
            earning += 2; // $2 per ad
            document.getElementById("earn").innerText = earning;

            alert("Congrats! You've earned $2 for watching the ad.");
        }
    }, 1000);
}

// Withdraw function
function withdraw() {
    if (earning <= 0) {
        alert("You don't have any earnings yet!");
        return;
    }

    // Open WhatsApp with pre-filled text
    let phoneNumber = "923000000000"; // Replace with your number
    let message = `Hi! I want to withdraw $${earning} from Waseem Ads Platform.`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`);
}