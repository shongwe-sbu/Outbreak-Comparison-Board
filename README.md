# COVID-19 Early Outbreak Dashboard

This browser-based application loads data from `covid-19.json`. Select a country to view its confirmed cases over time in a line chart.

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