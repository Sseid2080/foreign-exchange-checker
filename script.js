
const amountInput = document.getElementById("amount");

const fromCurrency = document.getElementById("fromCurrency");

const toCurrency = document.getElementById("toCurrency");

const convertButton = document.getElementById("convertButton");

const swapButton = document.getElementById("swapButton");

const resultBox = document.getElementById("result");


// Currency conversion function
async function convertCurrency() {

    const amount = Number(amountInput.value);

    const from = fromCurrency.value;
    const to = toCurrency.value;

    // Check the entered amount
    if (!amountInput.value || !Number.isFinite(amount) || amount <= 0) {
        resultBox.innerHTML = `
            <p class="error">Please enter a valid amount!</p>
        `;
        return;
    }

    // Show loading message
    convertButton.disabled = true;
    convertButton.textContent = "Converting...";

    resultBox.innerHTML = "<p>Loading exchange rates...</p>";

    try {

        // Get exchange rates from API
        const response = await fetch(
            `https://open.er-api.com/v6/latest/${from}`
        );

        const data = await response.json();

        if (!response.ok || data.result !== "success") {
            throw new Error("Exchange rate unavailable.");
        }

        // Get the selected currency rate
        const rate = data.rates[to];

        if (!rate) {
            throw new Error("Currency not supported.");
        }

        // Calculate converted amount
        const convertedAmount = amount * rate;

        // Display result
        resultBox.innerHTML = `
            <p>Converted Amount</p>

            <h3>
                ${convertedAmount.toLocaleString("en-US", {
                    maximumFractionDigits: 2
                })} ${to}
            </h3>

            <small>
                1 ${from} = ${rate.toFixed(4)} ${to}
            </small>
        `;

    } catch (error) {

        resultBox.innerHTML = `
            <p class="error">
                Unable to convert currency. Please try again.
            </p>
        `;

        console.error(error);

    } finally {

        convertButton.disabled = false;
        convertButton.textContent = "Convert Currency";

    }
}


// Swap selected currencies
swapButton.addEventListener("click", function() {

    const temporaryCurrency = fromCurrency.value;

    fromCurrency.value = toCurrency.value;

    toCurrency.value = temporaryCurrency;

    resultBox.innerHTML = "<p>Click Convert Currency to see the result.</p>";

});


// Convert button event
convertButton.addEventListener("click", convertCurrency);
