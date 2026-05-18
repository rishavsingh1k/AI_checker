window.onload = async function () {

    const payload = {
        cart_value: 4500,
        idle_time: 40,
        payment_failures: 1,
        exit_intent: true,
        time_on_checkout: 250
    };

    const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(payload)
    });

    const data = await response.json();

    document.getElementById("riskText").innerHTML =
        "Risk Score: " + data.abandonment_risk;

    if (data.abandonment_risk > 0.7) {

        showPopup();

        const recoveryResponse = await fetch(
            "http://127.0.0.1:8000/recovery",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(payload)
            }
        );

        const recoveryData = await recoveryResponse.json();

        document.getElementById("message").innerHTML =
            recoveryData.message;

        document.getElementById("recoveryText").innerHTML =
            "Recovery Activated";
    }
};

function showPopup() {
    document.getElementById("popup").classList.remove("hidden");
}

function closePopup() {
    document.getElementById("popup").classList.add("hidden");
}

async function sendMessage() {

    const input = document.getElementById("chatInput");

    const chatArea = document.getElementById("chatArea");

    const userMessage = input.value;

    if (userMessage.trim() === "") return;

    const userDiv = document.createElement("div");

    userDiv.innerHTML =
        `<p><b>User:</b> ${userMessage}</p>`;

    chatArea.appendChild(userDiv);

    input.value = "";

    const response = await fetch(
        "http://127.0.0.1:8000/chat",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: userMessage
            })
        }
    );

    const data = await response.json();

    const botDiv = document.createElement("div");

    botDiv.innerHTML =
        `<p><b>Assistant:</b> ${data.reply}</p>`;

    chatArea.appendChild(botDiv);

    chatArea.scrollTop = chatArea.scrollHeight;
}