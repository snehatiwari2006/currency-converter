const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");
const msg = document.getElementById("msg");
const result = document.getElementById("result");
const button = document.getElementById("btn");

// load currencies
async function loadCurrencies() {
  msg.innerText = "Loading...";

  try {
    let res = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
    let data = await res.json();

    let currencies = Object.keys(data.rates);

    currencies.forEach(c => {
      let opt1 = document.createElement("option");
      let opt2 = document.createElement("option");

      opt1.value = opt2.value = c;
      opt1.innerText = opt2.innerText = c;

      fromSelect.appendChild(opt1);
      toSelect.appendChild(opt2);
    });

    fromSelect.value = "USD";
    toSelect.value = "INR";

    msg.innerText = "";
  } catch (e) {
    msg.innerText = "Error loading currencies";
  }
}

// convert function
async function convert() {
  let amount = document.getElementById("amount").value;
  let from = fromSelect.value;
  let to = toSelect.value;

  if (!amount || amount <= 0) {
    result.innerText = "Enter valid amount";
    return;
  }

  msg.innerText = "Converting...";
  result.innerText = "";

  try {
    let res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
    let data = await res.json();

    let rate = data.rates[to];

    if (!rate) {
      throw "Invalid";
    }

    let ans = (amount * rate).toFixed(2);

    msg.innerText = "";
    result.innerText = `${amount} ${from} = ${ans} ${to}`;
  } catch (e) {
    msg.innerText = "Something went wrong";
  }
}

// events
button.addEventListener("click", convert);
document.getElementById("amount").addEventListener("input", convert);
fromSelect.addEventListener("change", convert);
toSelect.addEventListener("change", convert);

// initial call
loadCurrencies();