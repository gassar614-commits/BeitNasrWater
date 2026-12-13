function shareReportText(text, title = "تقرير") {
  if (window.AndroidBridge && typeof window.AndroidBridge.shareText === "function") {
    window.AndroidBridge.shareText(text, title);
    return;
  }
  if (navigator.share) {
    navigator.share({ title, text }).catch(() => {});
  }
}

function exportJsonBackup(filename, jsonString) {
  if (window.AndroidBridge && typeof window.AndroidBridge.saveAndShareFile === "function") {
    window.AndroidBridge.saveAndShareFile(filename, jsonString, "application/json", false);
    return;
  }
  const blob = new Blob([jsonString], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}