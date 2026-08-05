const form = document.querySelector("form");
const resultBoxYear = document.querySelector(".result-year");
const resultBoxMonth = document.querySelector(".result-month");
const resultBoxDay = document.querySelector(".result-day");

console.log(form);
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const dayInput = form[0];
  const monthInput = form[1];
  const yearInput = form[2];

  let hasError = false;

  const dayInputValue = cleanInputValue(dayInput.value);
  const monthInputValue = cleanInputValue(monthInput.value);
  const yearInputValue = cleanInputValue(yearInput.value);
  const currentDate = new Date();

  console.log({ dayInput, monthInput, yearInput });
  console.log({ dayInputValue, monthInputValue, yearInputValue });

  //validation for day input
  if (dayInputValue < 1) {
    hasError = true;
    dayInput.classList.add("error");
    dayInput.nextElementSibling.innerHTML = "Invalid Value";
    dayInput.previousElementSibling.classList.add("error");
  } else if (dayInputValue > 31) {
    hasError = true;
    dayInput.classList.add("error");
    dayInput.nextElementSibling.innerHTML = "Max day is 31";
    dayInput.previousElementSibling.classList.add("error");
  } else {
    hasError = false;
    dayInput.classList.remove("error");
    dayInput.nextElementSibling.innerHTML = "";
    dayInput.previousElementSibling.classList.remove("error");
  }
  const x = new Date(currentDate.getFullYear(), 2, 0).getDate();

  console.log(x);
  // validation for month input
  if (monthInputValue < 1) {
    hasError = true;
    monthInput.classList.add("error");
    monthInput.nextElementSibling.innerHTML = "Invalid Value";
    monthInput.previousElementSibling.classList.add("error");
  } else if (monthInputValue > 12) {
    hasError = true;
    monthInput.classList.add("error");
    monthInput.nextElementSibling.innerHTML = "Max month is 12";
    monthInput.previousElementSibling.classList.add("error");
  } else if ([4, 6, 9].includes(monthInputValue) && dayInputValue > 30) {
    hasError = true;
    dayInput.classList.add("error");
    dayInput.nextElementSibling.innerHTML = "Max day is 30";
    dayInput.previousElementSibling.classList.add("error");
  } else if (monthInputValue === 2 && dayInputValue > x) {
    hasError = true;
    dayInput.classList.add("error");
    dayInput.nextElementSibling.innerHTML = "Max day is " + x;
    dayInput.previousElementSibling.classList.add("error");
  } else {
    hasError = false;
    monthInput.classList.remove("error");
    monthInput.nextElementSibling.innerHTML = "";
    monthInput.previousElementSibling.classList.remove("error");
  }

  //validation for year input
  if (yearInputValue < 1) {
    hasError = true;
    yearInput.classList.add("error");
    yearInput.nextElementSibling.innerHTML = "Invalid Value";
    yearInput.previousElementSibling.classList.add("error");
  } else {
    hasError = false;
    yearInput.classList.remove("error");
    yearInput.nextElementSibling.innerHTML = "";
    yearInput.previousElementSibling.classList.remove("error");
  }

  if (hasError === false) {
    console.log("Calculate the value");

    const birthDate = new Date(
      yearInputValue,
      monthInputValue - 1,
      dayInputValue
    );
    console.log("Birthday Date", birthDate);
    console.log("Current Date", currentDate);

    let years = currentDate.getFullYear() - birthDate.getFullYear();
    let months = currentDate.getMonth() - birthDate.getMonth();
    let days = currentDate.getDate() - birthDate.getDate();

    if (days < 0) {
      months -= 1;
      // months = months -1;
      // months--
      const lastMonth = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        0
      );
      days += lastMonth.getDate();
    }

    if (months < 0) {
      years--;
      months = +12;
    }

    resultBoxYear.firstElementChild.innerHTML = years;
    resultBoxMonth.firstElementChild.innerHTML = months;
    resultBoxDay.firstElementChild.innerHTML = days;
  }
});

function cleanInputValue(value) {
  const cleanedValue = Number(value?.trim() || 0) || 0;
  return cleanedValue;
}
