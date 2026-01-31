# Playwright E2E Tests

This project uses the Playwright Test to validate the Sinhala translation workflow on https://www.swifttranslator.com/.

Tests live under [tests/](tests) and include:
- [sinhalaTranslator.spec.js](tests/sinhalaTranslator.spec.js)

## Prerequisites
- Node.js 20.x, 22.x or 24.x
- Install dependencies and Playwright browsers:

```powershell
npm install
npx playwright install --with-deps
```

## Quick Start
- Run all tests (default headless across Chromium/Firefox/WebKit):

```powershell
npx playwright test
```

- Run a single spec in a headed Chromium browser:

```powershell
npx playwright test tests/sinhalaTranslator.spec.js --project=chromium --headed
```

- Run in UI mode (watch, live steps, time travel):

```powershell
npx playwright test --ui
```

## HTML Reports
The HTML reporter is enabled in [playwright.config.js](playwright.config.js).

- Open the latest report:

```powershell
npx playwright show-report
```

- If `show-report` fails with a port conflict (`EADDRINUSE`), try one of these:
  1. Open the generated report file directly:

     ```powershell
     Start-Process
     ```

  2. Change host/port for the report server and retry:

     ```powershell
     $env:PLAYWRIGHT_HTML_PORT=9331; $env:PLAYWRIGHT_HTML_HOST='127.0.0.1'; npx playwright show-report
     ```

## Project Structure
- [package.json](package.json): dependencies and scripts
- [playwright.config.js](playwright.config.js): test configuration, browsers, reporter
- [tests/](tests): test specs
- [playwright-report/](playwright-report): latest HTML report output after a run
- [test-results/](test-results): raw run artifacts

## Test Notes
- [sinhalaTranslator.spec.js](tests/sinhalaTranslator.spec.js) navigates to the site before each test and uses web-first locators:
  - Input: `textarea[placeholder*="Singlish"]`
  - Output: `.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50`
- A short wait (`page.waitForTimeout(3000)`) allows the translation to render; adjust if responses are slower/faster.

## Troubleshooting
- Port `EADDRINUSE` on `show-report`:

  ```powershell
  Get-NetTCPConnection -LocalPort 9323 -State Listen | Select-Object -First 1
  # If needed, terminate the owning process (use with care):
  Stop-Process -Id <PID> -Force
  ```

- Missing browsers:

  ```powershell
  npx playwright install --with-deps
  ```

- Proxy / firewall:
  - Ensure Playwright can download browsers and access external sites from tests.

## Optional: npm Scripts
You can add helpful scripts in [package.json](package.json):

```json
{
  "scripts": {
    "test": "playwright test",
    "test:headed": "playwright test --project=chromium --headed",
    "report": "playwright show-report"
  }
}
```

Then run:

```powershell
npm run test
npm run test:headed
npm run report
```