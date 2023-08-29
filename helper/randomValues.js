function randomOneValue(values) {
    let randomNumber = Math.floor(Math.random() * (values.length - 1));
    return values[randomNumber];
}

function randomCatalogInvoices() {
    const randomNumber = Math.floor(Math.random() * 100000000); // Generates a random 8-digit number
    const formattedNumber = String(randomNumber).padStart(8, '0'); // Pads the number with leading zeros if necessary
    return `CTLOG-${formattedNumber}`;
}

module.exports = {randomOneValue,randomCatalogInvoices}
