const countrySelect = document.querySelector("#countrySelect");
const statusMessage = document.querySelector("#statusMessage");
const chartCanvas = document.querySelector("#casesChart");

let countries = [];
let casesChart;

function populateCountryOptions() {
  countrySelect.replaceChildren();

  countries.forEach((country) => {
    const option = document.createElement("option");
    option.value = country.country;
    option.textContent = country.country;
    countrySelect.appendChild(option);
  });

  countrySelect.disabled = false;
}

function renderConfirmedChart() {
  const selectedCountry = countries.find(
    (country) => country.country === countrySelect.value
  );

  if (!selectedCountry || !Array.isArray(selectedCountry.data) || selectedCountry.data.length === 0) {
    statusMessage.textContent = "No data is available for this country.";
    return;
  }

  const records = selectedCountry.data;
  const labels = records.map((record) => record.date);
  const confirmedCases = records.map((record) => Number(record.confirmed));

  if (labels.some((date) => !date) || confirmedCases.some((value) => !Number.isFinite(value))) {
    statusMessage.textContent = "The country data is missing valid dates or confirmed-case values.";
    return;
  }

  if (!casesChart) {
    casesChart = new Chart(chartCanvas, {
      type: "line",
      data: {
        labels,
        datasets: [{
          label: "Confirmed cases",
          data: confirmedCases,
          borderColor: "#eb2525",
          backgroundColor: "rgba(235, 37, 192, 0.15)",
          fill: true,
          tension: 0.2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    });
  } else {
    casesChart.data.labels = labels;
    casesChart.data.datasets[0].data = confirmedCases;
    casesChart.update();
  }

  statusMessage.textContent = "";

  console.table(records);
}

async function loadData() {
  try {
    const response = await fetch("./covid-19.json");

    if (!response.ok) {
      throw new Error(`Could not load the JSON file: ${response.status}`);
    }

    const dataset = await response.json();

    if (!Array.isArray(dataset.countries) || dataset.countries.length === 0) {
      throw new Error("The JSON does not contain a countries list.");
    }

    countries = dataset.countries;
    populateCountryOptions();

    countrySelect.value = countries.some((country) => country.country === "China")
      ? "China"
      : countries[0].country;

    renderConfirmedChart();
  } catch (error) {
    statusMessage.textContent = "Could not load the COVID-19 data. Check the browser console.";
    console.error(error);
  }
}

countrySelect.addEventListener("change", renderConfirmedChart);
loadData();