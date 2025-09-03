// 🌐 Base URL for fetching currency exchange rates
const BASE_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

// 🔍 Select key DOM elements
const dropdowns = document.querySelectorAll(".dropdown select"); // Both currency dropdowns
const btn = document.querySelector("form button"); // Get Exchange Rate button
const fromCurr = document.querySelector(".from select"); // From currency dropdown
const toCurr = document.querySelector(".to select"); // To currency dropdown
const msg = document.querySelector(".msg"); // Message area to show conversion result
const swapBtn = document.getElementById("swap-btn"); // Swap icon/button
const timestamp = document.querySelector(".timestamp"); // Timestamp display

// 🔁 Populate both dropdowns with currency codes from countryList
for (let select of dropdowns) {
  for (currCode in countryList) {
    let newOption = document.createElement("option"); // Create a new <option> element
    newOption.innerText = currCode; // Display currency code (e.g., USD)
    newOption.value = currCode; // Set value for form submission

    // Set default selections
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }

    select.append(newOption); // Add option to the dropdown
  }

  // 🏳️ Update flag when currency changes
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

// 💱 Fetch and display exchange rate
const updateExchangeRate = async () => {
  let amount = document.querySelector(".amount input"); // Get input field
  let amtVal = amount.value; // Get entered amount

  // 📅 Format today's date for timestamp
  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
  timestamp.textContent = `Rates updated: ${formattedDate}`; // Show update time

  // 🚫 Validate input
  if (isNaN(amtVal) || amtVal === "" || parseFloat(amtVal) <= 0) {
    alert("Please enter a valid amount");
    return;
  }

  amtVal = parseFloat(amtVal); // Convert to number

  // 🔗 Build API URL using selected "from" currency
  const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;

  // 📡 Fetch exchange rate data
  let response = await fetch(URL);
  let data = await response.json();

  // 🔍 Extract conversion rate
  let fromCurrencyCode = fromCurr.value.toLowerCase();
  let toCurrencyCode = toCurr.value.toLowerCase();
  let rate = data[fromCurrencyCode][toCurrencyCode];

  // 🧮 Calculate final converted amount
  let finalAmount = amtVal * rate;

  // 📝 Display result
  msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
};

// 🏳️ Update flag image based on selected currency
const updateFlag = (element) => {
  let currCode = element.value; // Get selected currency code
  let countryCode = countryList[currCode]; // Get corresponding country code
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`; // Build flag URL
  let img = element.parentElement.querySelector("img"); // Find image element
  img.src = newSrc; // Update image source
};

// 🔄 Swap currencies and update flags + exchange rate
swapBtn.addEventListener("click", () => {
  let temp = fromCurr.value;
  fromCurr.value = toCurr.value;
  toCurr.value = temp;

  updateFlag(fromCurr); // Update "from" flag
  updateFlag(toCurr); // Update "to" flag
  updateExchangeRate(); // Refresh conversion result
});

// 🖱️ Handle button click to fetch exchange rate
btn.addEventListener("click", (evt) => {
  evt.preventDefault(); // Prevent form reload
  updateExchangeRate(); // Fetch and display rate
});

// 🚀 Automatically fetch rate on page load
window.addEventListener("load", () => {
  updateExchangeRate();
});
