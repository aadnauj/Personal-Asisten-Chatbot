# Personal OS: AI Assistant di Telegram
Catat pengeluaran, jam kerja, dan atur jadwal lewat chat. (n8n + Gemini + Google Workspace)

![workflow](screenshot.png)

## Cara pasang
1. Buat Google Sheet, jalankan `setup-sheets.gs` di Apps Script.
2. Import `template.json` ke n8n.
3. Buat credential: Telegram, Gemini, Google Sheets, Google Calendar.
4. Pilih spreadsheet, sheet, dan kalender di tiap node.
5. Isi ID Telegram kamu di node IF.
6. Publish (n8n butuh URL HTTPS publik).