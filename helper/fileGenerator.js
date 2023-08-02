const fs = require('fs');
const XLSX = require('xlsx');
const path = require('path');

function arraysToCSV(headers, values) {
    if (!Array.isArray(headers) || !Array.isArray(values)) {
      throw new Error('Both parameters must be arrays.');
    }

    if (headers.length !== values.length) {
      throw new Error('Both arrays must have the same length.');
    }

    const csvRows = [];
    csvRows.push(headers.join(','));

    const rowValues = values.map(value => {
      const escapedValue = value.toString().replace(/"/g, '""');
      return `"${escapedValue}"`;
    });
    csvRows.push(rowValues.join(','));
    return csvRows.join('\n');
}

function generateCSVFile(headers, values, filePath){
    let csvRows = [];
    csvRows = arraysToCSV(headers, values)

    fs.writeFile(filePath, csvRows, (err) => {
        if (err) {
          console.error('Error writing CSV file:', err);
        } else {
          console.log('CSV file saved successfully.');
        }
      });
}

function generateXLSX(header, values, sheetName, filePath, additionalRows = []) {
  const workbook = XLSX.utils.book_new();
  const worksheetData = [...additionalRows, header, values]; // Combine additionalRows, header, and values into a 2D array
  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);

  const filename = path.join(filePath, `${sheetName}.xlsx`);
  XLSX.writeFile(workbook, filename);
  console.log('XLSX file saved successfully.');
}

module.exports = {arraysToCSV,generateCSVFile,generateXLSX}
