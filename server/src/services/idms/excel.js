'use strict';

const ExcelJS = require('exceljs');
const { exportClaims } = require('./analytics');

const PROCESS_LABELS = {
  2: 'Согласовано',
  6: 'В подготовке',
  7: 'Подготовка завершена',
  9: 'Частичная допоставка',
  11: 'Полная допоставка',
  1: 'Возврат на доработку',
  3: 'Отклонено',
};
const WORKFLOW_LABELS = {
  '-2': 'Отклонена',
  '-1': 'Аннулирована',
  3: 'Аудит представителя',
  4: 'Аудит отдела поддержки проекта',
  5: 'Возврат',
  10: 'Подтверждение завода',
};
const CLAIM_STATUS_LABELS = { 1: 'Открыта', 2: 'Закрыта' };

function label(map, value, emptyLabel) {
  if (value === null || value === undefined) return emptyLabel;
  return map[String(value)] || ('Код ' + value);
}

function formatDate(value) {
  return value ? String(value).slice(0, 10) : '';
}

async function buildClaimsWorkbook(query = {}) {
  const rows = await exportClaims(query);
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'MBS IDMS';
  workbook.created = new Date();
  const sheet = workbook.addWorksheet('Заявки', {
    views: [{ state: 'frozen', ySplit: 1 }],
  });
  sheet.columns = [
    { header: 'Application No.', key: 'applicationNo', width: 24 },
    { header: 'Дата заявки', key: 'claimDate', width: 12 },
    { header: 'Занесено', key: 'createTime', width: 20 },
    { header: 'Сотрудник', key: 'applicant', width: 20 },
    { header: 'Модель', key: 'modelCode', width: 12 },
    { header: 'Part No.', key: 'partNo', width: 20 },
    { header: 'Part Name', key: 'partName', width: 34 },
    { header: 'Кол-во', key: 'quantity', width: 9 },
    { header: 'Process result', key: 'processResultLabel', width: 24 },
    { header: 'Статус', key: 'statusLabel', width: 28 },
    { header: 'Claim status', key: 'claimStatusLabel', width: 14 },
    { header: 'Одобрено', key: 'approvedLabel', width: 10 },
    { header: 'labor hour price', key: 'laborHourPrice', width: 17 },
    { header: 'labor hour price list', key: 'laborHourPriceList', width: 20 },
    { header: 'Описание', key: 'description', width: 42 },
    { header: 'Вложения', key: 'attachments', width: 46 },
    { header: 'ID заявки', key: 'claimId', width: 38 },
  ];
  sheet.addRows(rows.map(row => ({
    applicationNo: row.applicationNo || '',
    claimDate: formatDate(row.claimDate),
    createTime: row.createTime ? String(row.createTime).replace('T', ' ').replace('Z', '') : '',
    applicant: row.applicant || '',
    modelCode: row.modelCode || '',
    partNo: row.partNo || '',
    partName: row.partName || '',
    quantity: row.quantity == null ? null : Number(row.quantity),
    processResultLabel: label(PROCESS_LABELS, row.processResult, 'Без результата'),
    statusLabel: row.status == null ? '—' : label(WORKFLOW_LABELS, row.status, '—'),
    claimStatusLabel: label(CLAIM_STATUS_LABELS, row.claimStatus, '—'),
    approvedLabel: row.approved ? 'Да' : 'Нет',
    laborHourPrice: Number(row.laborHourPrice || 0),
    laborHourPriceList: Number(row.laborHourPriceList || 0),
    description: row.description || '',
    attachments: (row.attachments || []).map(a => a.fileName).filter(Boolean).join('; '),
    claimId: row.claimId || '',
  })));
  const header = sheet.getRow(1);
  header.font = { bold: true, color: { argb: 'FFFFFFFF' } };
  header.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF2563EB' } };
  header.alignment = { vertical: 'middle', wrapText: true };
  header.height = 30;
  sheet.eachRow((row, number) => {
    if (number === 1) return;
    row.alignment = { vertical: 'top', wrapText: true };
  });
  sheet.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: sheet.columns.length } };
  sheet.getColumn('laborHourPrice').numFmt = '#,##0.00';
  sheet.getColumn('laborHourPriceList').numFmt = '#,##0.00';
  return Buffer.from(await workbook.xlsx.writeBuffer());
}

module.exports = { buildClaimsWorkbook };
