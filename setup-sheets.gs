function setup() {
  const ss = SpreadsheetApp.getActive();
  ss.rename('Personal_OS_Bot');
  ss.setSpreadsheetLocale('en_US'); // biar rumus pakai koma
  ss.setSpreadsheetTimeZone('Asia/Jakarta');

  const tab = n => ss.getSheetByName(n) || ss.insertSheet(n);
  const tabs = {
    Pengeluaran: ['Timestamp','Tanggal','Item','Kategori','Nominal','Metode'],
    Log_Fasilitator: ['Timestamp','Tanggal','Aktivitas','Durasi_Jam','Catatan'],
    Log_English: ['Tanggal','Topik','Koreksi_Utama','Vocab_Upgrade']
  };
  for (const [n, h] of Object.entries(tabs)) tab(n).getRange(1, 1, 1, h.length).setValues([h]);

  const senin = 'TODAY()-WEEKDAY(TODAY(),2)+1';
  tab('Dashboard_Ringkasan').getRange('A1:B6').setValues([
    ['Metrik', 'Nilai'],
    ['Pengeluaran Minggu Ini', `=SUMIFS(Pengeluaran!E:E,Pengeluaran!B:B,">="&${senin})`],
    ['Pengeluaran Bulan Ini', '=SUMIFS(Pengeluaran!E:E,Pengeluaran!B:B,">="&EOMONTH(TODAY(),-1)+1,Pengeluaran!B:B,"<="&EOMONTH(TODAY(),0))'],
    ['Jam Fasilitator Minggu Ini', `=SUMIFS(Log_Fasilitator!D:D,Log_Fasilitator!B:B,">="&${senin})`],
    ['Sisa Kuota Fasilitator', '=MAX(0,10-B4)'],
    ['Latihan English Minggu Ini', `=COUNTIFS(Log_English!A:A,">="&${senin})`]
  ]);
}