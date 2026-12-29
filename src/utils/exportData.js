import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

const formatValue = (value) => {
  if (value === null || value === undefined) return '';

  if (typeof value === 'object') {
    return JSON.stringify(value);
  }

  return String(value);
};

// Escape CSV values safely.
const escapeCSV = (value) => {
  let text = formatValue(value);

  // Prevent spreadsheet formula injection.
  if (/^[=+\-@\t\r]/.test(text)) {
    text = `'${text}`;
  }

  return `"${text.replace(/"/g, '""')}"`;
};

// Export data to CSV.
export const exportToCSV = (
  data,
  columns,
  fileName = 'cyvora-export'
) => {
  if (!Array.isArray(data) || data.length === 0) {
    throw new Error('No data available to export.');
  }

  if (!Array.isArray(columns) || columns.length === 0) {
    throw new Error('No export columns available.');
  }

  const headers = columns.map((column) =>
    escapeCSV(column.header)
  );

  const rows = data.map((item) =>
    columns.map((column) =>
      escapeCSV(item[column.dataKey])
    )
  );

  const csvContent = [
    headers.join(','),
    ...rows.map((row) => row.join(','))
  ].join('\r\n');

  const blob = new Blob(['\uFEFF' + csvContent], {
    type: 'text/csv;charset=utf-8;'
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = `${fileName}.csv`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => URL.revokeObjectURL(url), 1000);

  return true;
};

// Export data to PDF.
export const exportToPDF = (
  data,
  columns,
  title = 'CYVORA Report',
  fileName = 'cyvora-report'
) => {
  if (!Array.isArray(data) || data.length === 0) {
    throw new Error('No data available to export.');
  }

  if (!Array.isArray(columns) || columns.length === 0) {
    throw new Error('No export columns available.');
  }

  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });

  doc.setProperties({
    title: `CYVORA - ${title}`,
    subject: 'Cybersecurity Data Report',
    author: 'CYVORA'
  });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text('CYVORA', 14, 15);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.text(title, 14, 24);

  doc.setFontSize(9);
  doc.text(
    `Generated on: ${new Date().toLocaleDateString('en-GB')}`,
    14,
    31
  );

  autoTable(doc, {
    startY: 38,

    head: [
      columns.map((column) => formatValue(column.header))
    ],

    body: data.map((item) =>
      columns.map((column) =>
        formatValue(item[column.dataKey])
      )
    ),

    theme: 'grid',

    styles: {
      font: 'helvetica',
      fontSize: 8,
      cellPadding: 3,
      overflow: 'linebreak',
      valign: 'middle'
    },

    headStyles: {
      fillColor: [20, 35, 60],
      textColor: [255, 255, 255],
      fontStyle: 'bold'
    },

    alternateRowStyles: {
      fillColor: [245, 247, 250]
    },

    margin: {
      top: 38,
      left: 14,
      right: 14,
      bottom: 15
    },

    didDrawPage: () => {
      const pageNumber = doc.internal.getNumberOfPages();

      doc.setFontSize(8);
      doc.setTextColor(120);

      doc.text(
        `CYVORA | Page ${pageNumber}`,
        doc.internal.pageSize.getWidth() - 14,
        doc.internal.pageSize.getHeight() - 7,
        { align: 'right' }
      );
    }
  });

  doc.save(`${fileName}.pdf`);

  return true;
};