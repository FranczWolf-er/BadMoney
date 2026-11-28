// Nastavení cloudové zálohy (viz NAVOD.md). Stačí vyplnit jedno úložiště, nebo žádné a zálohovat do souboru.
window.BADMONEY_CONFIG = {
  // OneDrive: "Application (client) ID" z registrace aplikace v Microsoft Entra (vlastní registrace BadMoney, viz NAVOD.md).
  clientId: '',
  tenant: 'common',      // 'common' = osobní i pracovní/školní účty Microsoft
  // Google Drive: "Client ID" (končí na .apps.googleusercontent.com) z Google Cloud Console.
  googleClientId: ''
};
