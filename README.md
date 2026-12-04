# COVID-19 Early Outbreak Dashboard

This browser-based application loads data from `covid-19.json`. Select a country to view the latest reported confirmed, death, recovered, and active case totals, cumulative trends, and the increase in confirmed cases between observations.

## Chart library

The dashboard uses Chart.js because it supports both line and bar charts in a lightweight browser-based setup, without requiring a build process. Its responsive chart options help the visualizations fit different screen widths.

## Calculations

- Active cases are calculated from the latest record as confirmed cases minus deaths minus recoveries.
- The new confirmed cases chart subtracts the previous available observation's cumulative confirmed total from the current observation's total. The first observation is shown as zero because there is no previous record.
- The dataset contains observations on selected dates, not daily records. Therefore, the bar chart shows increases since the previous observation, not exact daily case counts.
- The date controls filter the displayed observations. Metric cards show the latest record within the selected date range. In the bar chart, a range's first displayed bar still compares against the previous available observation, even if it falls before the selected start date.

## Data notes

- The supplied China records show confirmed cases increasing from 75,569 on February 20, 2020 to 81,554 on March 31, 2020. They do not show a February peak, so that requested screenshot cannot be supported by this dataset.
- South Africa's first supplied observation is March 5, 2020, with one confirmed case.

## Testing evidence

The dashboard was checked in a browser for all five country selections, country-specific metric and chart updates, date filtering, interval-increase calculations, and responsive layouts.

- [Italy: latest metrics](screenshots/italy-march-growth.png)
- [Italy: cumulative trends showing March growth](screenshots/italy-cumulative-trends.png)
- [Italy: March 10 increase of 9,021 since the previous observation](screenshots/italy-daily-increase-example.png)
- [South Africa: March 5 first-observation tooltip showing one confirmed case](screenshots/south-africa-first-case.png)
- [China: cumulative trends from the supplied data](screenshots/china-provided-observations.png) (the supplied data does not show a February peak)

For Italy, the interval increases shown by the supplied records are 280, 845, 9,021, 36,872, and 58,771. These are differences between observation dates, not daily totals.

## What you need

- The project files on your computer.
- Python installed. If needed, download it from [python.org/downloads](https://www.python.org/downloads/).
- An internet connection to load the Chart.js library.

You do not need Visual Studio Code or extra project packages to run the application.

## Project files

Keep these files together in the same folder:

- `index.html`
- `script.js`
- `styles.css`
- `covid-19.json`

If you download the project as a ZIP file, extract it before running the application.

## Run on Windows

1. Open **File Explorer** and find the project folder containing `index.html`.
2. Click the File Explorer address bar, type `powershell`, and press **Enter**. A PowerShell window should open in the project folder.
3. Check that Python is installed:

   ```powershell
   py --version
   ```

   If Windows cannot find `py`, install Python from [python.org/downloads](https://www.python.org/downloads/), then close and reopen PowerShell.

4. Start the local web server:

   ```powershell
   py -m http.server 8000
   ```

5. Keep the PowerShell window open while using the application.
6. Open a web browser and enter [http://localhost:8000](http://localhost:8000) in the address bar. Press **Enter** to open the application.
7. To stop the server, return to PowerShell and press **Ctrl+C**.

## Run with Visual Studio Code (optional)

1. Open the project folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already installed.
3. In the Explorer, right-click `index.html` and select **Open with Live Server**.

## Important

Do not open `index.html` by double-clicking it. That uses a `file://` address, which prevents the browser from loading the JSON data. Start a local server first, then open the address it serves.

`localhost` means the computer running the server. It is not a public website. An internet connection is required to load Chart.js from its CDN.

## Troubleshooting

- **The browser cannot open the page:** Make sure the server is running and its PowerShell window is still open.
- **Port 8000 is already in use:** Run `py -m http.server 8001` and open [http://localhost:8001](http://localhost:8001) instead.
- **The chart does not appear:** Check your internet connection, which is needed to load Chart.js.