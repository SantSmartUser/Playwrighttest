const XLSX = require('xlsx');

class ExcelWriter {

    constructor(path, sheetIndex = 0) {

        this.path = path;

        // Read workbook
        this.workbook = XLSX.readFile(path);

        // Get sheet name by index
        this.sheetName = this.workbook.SheetNames[sheetIndex];

        // Get sheet
        this.sheet = this.workbook.Sheets[this.sheetName];
    }

    
    // Write data into existing sheet
    writeData(rowNum, colNum, value) {

        // Convert sheet to JSON array
        let data = XLSX.utils.sheet_to_json(this.sheet, {
            header: 1
        });

        // Create row if missing
        if (!data[rowNum]) {
            data[rowNum] = [];
        }

        // Set cell value
        data[rowNum][colNum] = value;

        // Convert back to sheet
        this.sheet = XLSX.utils.aoa_to_sheet(data);

        // Update workbook
        this.workbook.Sheets[this.sheetName] = this.sheet;

        // Save workbook
        this.saveWorkbook();

        
        console.log('Data written successfully');
    }

    // Create new sheet and write data
    createSheet(sheetName, rowNum, colNum, value) {

        let data = [];

        data[rowNum] = [];

        data[rowNum][colNum] = value;

        const newSheet = XLSX.utils.aoa_to_sheet(data);

        // Add new sheet
        XLSX.utils.book_append_sheet(
            this.workbook,
            newSheet,
            sheetName
        );

        // Save workbook
        this.saveWorkbook();

        console.log('New sheet created successfully');
    }

    // Save workbook
    saveWorkbook() {

        XLSX.writeFile(this.workbook, this.path);
    }
}

module.exports = ExcelWriter;