const countrySelect = document.querySelector("#countrySelect");
const startDateInput = document.querySelector("#startDate");
const endDateInput = document.querySelector("#endDate");
const statusMessage = document.querySelector("#statusMessage");
const chartCanvas = document.querySelector("#casesChart");
const dailyCasesCanvas = document.querySelector("#dailyCasesChart");
const confirmedValue = document.querySelector("#confirmedValue");
const deathsValue = document.querySelector("#deathsValue");
const recoveredValue = document.querySelector("#recoveredValue");
const activeValue = document.querySelector("#activeValue");

let countries = [];
let casesChart;
let dailyCasesChart;

const numberFormatter = new Intl.NumberFormat();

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

function resetDateRange(country) {
  const dates = country.data.map((record) => record.date).sort();
  const firstDate = dates[0];
  const lastDate = dates[dates.length - 1];

  startDateInput.min = firstDate;
  startDateInput.max = lastDate;
  startDateInput.value = firstDate;
  startDateInput.disabled = false;

  endDateInput.min = firstDate;
  endDateInput.max = lastDate;
  endDateInput.value = lastDate;
  endDateInput.disabled = false;
}

function clearMetrics() {
  confirmedValue.textContent = "—";
  deathsValue.textContent = "—";
  recoveredValue.textContent = "—";
  activeValue.textContent = "—";
}

function renderDashboard() {
  const selectedCountry = countries.find(
    (country) => country.country === countrySelect.value
  );

  if (
    !selectedCountry ||
    !Array.isArray(selectedCountry.data) ||
    selectedCountry.data.length === 0
  ) {
    statusMessage.textContent = "No data is available for this country.";
    return;
  }

  const records = selectedCountry.data
    .map((record) => ({
      ...record,
      timestamp: Date.parse(record.date),
      confirmed: Number(record.confirmed),
      deaths: Number(record.deaths),
      recovered: Number(record.recovered)
    }))
    .sort((a, b) => a.timestamp - b.timestamp);

  if (records.some((record) =>
    !Number.isFinite(record.timestamp) ||
    !Number.isFinite(record.confirmed) ||
    !Number.isFinite(record.deaths) ||
    !Number.isFinite(record.recovered)
  )) {
    statusMessage.textContent =
      "The country data is missing valid dates or case values.";
    return;
  }

  if (startDateInput.value > endDateInput.value) {
    statusMessage.textContent = "The start date must be on or before the end date.";
    return;
  }

  const allConfirmedCases = records.map((record) => record.confirmed);
  const allDailyNewCases = allConfirmedCases.map((cases, index) =>
    index === 0 ? 0 : cases - allConfirmedCases[index - 1]
  );
  const visibleRecords = records
    .map((record, index) => ({ record, index }))
    .filter(({ record }) =>
      record.date >= startDateInput.value && record.date <= endDateInput.value
    );
  const filteredRecords = visibleRecords.map(({ record }) => record);
  const labels = filteredRecords.map((record) => record.date);
  const confirmedCases = filteredRecords.map((record) => record.confirmed);
  const deaths = filteredRecords.map((record) => record.deaths);
  const recoveries = filteredRecords.map((record) => record.recovered);
  const dailyNewCases = visibleRecords.map(({ index }) => allDailyNewCases[index]);
  const latestRecord = filteredRecords[filteredRecords.length - 1];

  if (latestRecord) {
    confirmedValue.textContent = numberFormatter.format(latestRecord.confirmed);
    deathsValue.textContent = numberFormatter.format(latestRecord.deaths);
    recoveredValue.textContent = numberFormatter.format(latestRecord.recovered);
    activeValue.textContent = numberFormatter.format(
      latestRecord.confirmed - latestRecord.deaths - latestRecord.recovered
    );
  } else {
    clearMetrics();
  }

  if (!casesChart) {
    casesChart = new Chart(chartCanvas, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Confirmed cases",
            data: confirmedCases,
            borderColor: "#dc2626",
            tension: 0.2
          },
          {
            label: "Deaths",
            data: deaths,
            borderColor: "#374151",
            tension: 0.2
          },
          {
            label: "Recoveries",
            data: recoveries,
            borderColor: "#16a34a",
            tension: 0.2
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: "index",
          intersect: false
        },
        scales: {
          x: {
            title: {
              display: true,
              text: "Date"
            }
          },
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: "People"
            }
          }
        }
      }
    });
  } else {
    casesChart.data.labels = labels;
    casesChart.data.datasets[0].data = confirmedCases;
    casesChart.data.datasets[1].data = deaths;
    casesChart.data.datasets[2].data = recoveries;
    casesChart.update();
  }

  if (!dailyCasesChart) {
    dailyCasesChart = new Chart(dailyCasesCanvas, {
      type: "bar",
      data: {
        labels,
        datasets: [{
          label: "Increase since previous observation",
          data: dailyNewCases,
          backgroundColor: "#2563eb"
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            title: {
              display: true,
              text: "Date"
            }
          },
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: "New confirmed cases"
            }
          }
        }
      }
    });
  } else {
    dailyCasesChart.data.labels = labels;
    dailyCasesChart.data.datasets[0].data = dailyNewCases;
    dailyCasesChart.update();
  }

  statusMessage.textContent = latestRecord
    ? ""
    : "No observations are available in the selected date range.";

  console.table(filteredRecords);
}

function handleCountryChange() {
  const selectedCountry = countries.find(
    (country) => country.country === countrySelect.value
  );

  if (
    selectedCountry &&
    Array.isArray(selectedCountry.data) &&
    selectedCountry.data.length > 0
  ) {
    resetDateRange(selectedCountry);
  }

  renderDashboard();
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

    resetDateRange(countries.find((country) => country.country === countrySelect.value));
    renderDashboard();
  } catch (error) {
    statusMessage.textContent = "Could not load the COVID-19 data. Check the browser console.";
    console.error(error);
  }
}

countrySelect.addEventListener("change", handleCountryChange);
startDateInput.addEventListener("change", renderDashboard);
endDateInput.addEventListener("change", renderDashboard);
loadData();