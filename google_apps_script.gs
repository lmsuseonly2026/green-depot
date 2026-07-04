/**
 * Green Depot - Google Apps Script
 * 部署方式：Google Apps Script → 新增專案 → 貼上此代碼 → 部署 → 網頁應用程式
 * 執行身分：我（帳戶擁有者）
 * 存取權：任何人（匿名）
 */

// ============ 設定區 ============
const SHEET_NAME = '預約記錄'; // Google Sheets 中的工作表名稱
const ADMIN_PASSWORD = 'admin2025';

// ============ 初始化試算表 ============
function doGet(e) {
  const action = e.parameter.action || '';
  
  switch(action) {
    case 'get':
      return getReservations(e);
    case 'add':
      return addReservation(e);
    case 'update':
      return updateReservation(e);
    case 'clear':
      return clearReservations(e);
    case 'export':
      return exportCSV(e);
    default:
      return ContentService.createTextOutput(JSON.stringify({
        status: 'error',
        message: '缺少 action 參數'
      })).setMimeType(ContentService.MimeType.JSON);
  }
}

// ============ 取得試算表 ============
function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.getRange(1, 1, 1, 7).setValues([['編號', '姓名', '稱呼', '電話', '時段', '狀態', '預約時間']]);
    sheet.getRange(1, 1, 1, 7).setFontWeight('bold');
    sheet.getRange(1, 1, 1, 7).setBackground('#E8F5E9');
  }
  return sheet;
}

// ============ 取得所有預約 ============
function getReservations(e) {
  const pass = e.parameter.password || '';
  if (pass !== ADMIN_PASSWORD) {
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: '密碼錯誤'
    })).setMimeType(ContentService.MimeType.JSON);
  }
  
  const sheet = getSheet();
  const data = sheet.getDataRange().getValues();
  const rows = [];
  for (let i = 1; i < data.length; i++) {
    rows.push({
      id: data[i][0],
      name: data[i][1],
      gender: data[i][2],
      phone: data[i][3],
      slot: data[i][4],
      status: data[i][5],
      createdAt: data[i][6]
    });
  }
  
  return ContentService.createTextOutput(JSON.stringify({
    status: 'success',
    data: rows
  })).setMimeType(ContentService.MimeType.JSON);
}

// ============ 新增預約 ============
function addReservation(e) {
  const sheet = getSheet();
  const lastRow = sheet.getLastRow();
  const newId = lastRow > 0 ? sheet.getRange(lastRow, 1).getValue() + 1 : 1;
  
  const name = e.parameter.name || '';
  const gender = e.parameter.gender || '先生';
  const phone = e.parameter.phone || '';
  const slot = e.parameter.slot || '';
  const status = e.parameter.status || 'pending';
  const createdAt = new Date().toISOString();
  
  sheet.appendRow([newId, name, gender, phone, slot, status, createdAt]);
  
  return ContentService.createTextOutput(JSON.stringify({
    status: 'success',
    id: newId,
    message: '預約已新增'
  })).setMimeType(ContentService.MimeType.JSON);
}

// ============ 更新預約狀態 ============
function updateReservation(e) {
  const pass = e.parameter.password || '';
  if (pass !== ADMIN_PASSWORD) {
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: '密碼錯誤'
    })).setMimeType(ContentService.MimeType.JSON);
  }
  
  const sheet = getSheet();
  const id = parseInt(e.parameter.id);
  const newStatus = e.parameter.status || '';
  
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === id) {
      sheet.getRange(i + 1, 6).setValue(newStatus);
      return ContentService.createTextOutput(JSON.stringify({
        status: 'success',
        message: '狀態已更新'
      })).setMimeType(ContentService.MimeType.JSON);
    }
  }
  
  return ContentService.createTextOutput(JSON.stringify({
    status: 'error',
    message: '找不到該筆記錄'
  })).setMimeType(ContentService.MimeType.JSON);
}

// ============ 清除全部 ============
function clearReservations(e) {
  const pass = e.parameter.password || '';
  if (pass !== ADMIN_PASSWORD) {
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: '密碼錯誤'
    })).setMimeType(ContentService.MimeType.JSON);
  }
  
  const sheet = getSheet();
  const lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    sheet.deleteRows(2, lastRow - 1);
  }
  
  return ContentService.createTextOutput(JSON.stringify({
    status: 'success',
    message: '全部記錄已清除'
  })).setMimeType(ContentService.MimeType.JSON);
}

// ============ 匯出 CSV ============
function exportCSV(e) {
  const pass = e.parameter.password || '';
  if (pass !== ADMIN_PASSWORD) {
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: '密碼錯誤'
    })).setMimeType(ContentService.MimeType.JSON);
  }
  
  const sheet = getSheet();
  const data = sheet.getDataRange().getValues();
  let csv = '\uFEFF';
  data.forEach(row => {
    csv += row.join(',') + '\n';
  });
  
  return ContentService.createTextOutput(csv)
    .setMimeType(ContentService.MimeType.CSV)
    .setFileName('green_depot_export.csv');
}

// ============ 測試函式 ============
function testAdd() {
  const e = {
    parameter: {
      name: '測試用戶',
      gender: '先生',
      phone: '12345678',
      slot: '1',
      status: 'pending'
    }
  };
  const result = addReservation(e);
  Logger.log(result.getContent());
}

function testGet() {
  const e = {
    parameter: {
      action: 'get',
      password: ADMIN_PASSWORD
    }
  };
  const result = getReservations(e);
  Logger.log(result.getContent());
}
