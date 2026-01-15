const payBtn = document.querySelector(".btn-buy");
const loadingOverlay = document.getElementById("loadingOverlay");
const loadingMessage = document.getElementById("loadingMessage");
const backHomeBtn = document.getElementById("backHomeBtn");

payBtn.addEventListener("click", () => {
    loadingOverlay.style.display = "flex"; 
    loadingMessage.textContent = "Processing your payment..."; 

    fetch("/stripe-checkout", {
        method: "POST",
        headers: new Headers({"Content-type": "application/json"}),
        body: JSON.stringify({
            items: JSON.parse(localStorage.getItem("cartItems")),
        }),
    })
    .then((res) => res.json())
    .then((data) => {
        
        loadingMessage.textContent = "Payment successful! 🎉 Redirecting you shortly...";
        
        
        setTimeout(() => {
            loadingOverlay.style.display = "flex"; 
            backHomeBtn.style.display = "block"; 
        }, 3000);
    })
    .catch((err) => {
        console.log(err);
        loadingMessage.textContent = "An unexpected error occurred. Please try again. 😕";
        setTimeout(() => {
            loadingOverlay.style.display = "none"; 
        }, 3000);
    });
});


backHomeBtn.addEventListener("click", () => {
    location.href = '/'; 
});