# Cottaway Website

This project is now a Next.js website for Cottaway.

## Getting started

```bash
npm install
npm run dev
```

The app uses the Next.js App Router and includes:

- Home, Services, About, and Contact pages
- Shared navigation and footer
- SEO metadata, `robots`, and `sitemap`

## Google Sheets contact form

Set `GOOGLE_SHEETS_WEBHOOK_URL` in your environment to a Google Apps Script web
app URL. The contact form posts this data to `/api/contact`, which forwards it
to that webhook:

- `submittedAt`
- `name`
- `company`
- `email`
- `service`
- `message`
- `source`

Example Google Apps Script:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    data.submittedAt || "",
    data.name || "",
    data.company || "",
    data.email || "",
    data.service || "",
    data.message || "",
    data.source || ""
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

Suggested sheet columns:

- `submittedAt`
- `name`
- `company`
- `email`
- `service`
- `message`
- `source`
