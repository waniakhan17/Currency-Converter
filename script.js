const YOUR_API_KEY = "63f3708142bb9ea932a0fd90f0c20ac2";
const API_URL = "https://api.exchangerate.host/convert";
const dropdowns = document.querySelectorAll(".dropdown select");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

for (let select of dropdowns) {
  for (currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "PKR") {
      newOption.selected = "selected";
    }
    select.append(newOption);
  }
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/shiny/64.png`;
  let image = element.parentElement.querySelector("img");
  image.src = newSrc;
};

const button = document.querySelector("button");
button.addEventListener("click", async (event) => {
  event.preventDefault();
  let amount = document.querySelector(".amount input");
  let amtValue = amount.value;

  if (amtValue === "" || amtValue < 1) {
    amtValue = 1;
    amount.value = "1";
  }

  // ✅ Proper URL with query params
  const URL = `${API_URL}?access_key=${YOUR_API_KEY}&from=${fromCurr.value}&to=${toCurr.value}&amount=${amtValue}`;

  try {
    let res = await fetch(URL);
    let data = await res.json();
    console.log("API response:", data);

    if (data.result !== undefined && data.success !== false) {
      let finalAmount = data.result;
      msg.innerText = `${amtValue} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
    } else {
      msg.innerText = `Conversion failed. Please check your input or try again later.`;
    }
  } catch (error) {
    console.error("Error fetching data:", error);
    msg.innerText = "Error fetching conversion rate.";
  }
});
