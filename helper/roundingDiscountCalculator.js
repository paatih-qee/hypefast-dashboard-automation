const { expect } = require("@playwright/test");

/**
 * Calculate discount amount from percentage with custom rounding rules
 * Rules: decimal <= 0.5 will round down, decimal > 0.5 will round up
 */
const calculateDiscountAmount = (basePrice, percentDiscount) => {
    const discountAmountRaw = basePrice * (percentDiscount / 100);
    const decimalPart = discountAmountRaw - Math.floor(discountAmountRaw);

    if (decimalPart <= 0.5) {
        console.log("Decimal kurang dari atau sama dengan 0.5, dibulatkan ke bawah");
        return Math.floor(discountAmountRaw);
    } else {
        console.log("Decimal lebih dari 0.5, dibulatkan ke atas");
        return Math.ceil(discountAmountRaw);
    }
};

/**
 * Calculate discount percentage from nominal discount with custom rounding rules
 * Rules:
 * - < 1% will always 1%
 * - 99% ≤ rawPercent < 100% will always 99%
 * - = 100% will always 100%
 * - decimal <= 0.5 will round down, decimal > 0.5 will round up
 */
const calculateDiscountPercentage = (nominalDiscount, basePrice) => {
    const rawPercent = (nominalDiscount / basePrice) * 100;
    const decimalPart = rawPercent - Math.floor(rawPercent);

    let calculatedPercent;
    if (rawPercent < 1) {
        calculatedPercent = 1;
        console.log("Diskon kurang dari 1%, diatur menjadi 1%");
    } else if (rawPercent >= 99 && rawPercent < 100) {
        calculatedPercent = 99;
        console.log("Diskon antara 99% - 99.9%, diatur menjadi 99%");
    } else if (rawPercent === 100) {
        calculatedPercent = 100;
        console.log("Diskon 100%");
    } else if (rawPercent > 100) {
      throw new Error("Persentase diskon produk melebihi 100%");
    }
    else if (decimalPart <= 0.5) {
        calculatedPercent = Math.floor(rawPercent);
        console.log("Decimal kurang dari atau sama dengan 0.5, dibulatkan ke bawah");
    } else {
        calculatedPercent = Math.ceil(rawPercent);
        console.log("Decimal lebih dari 0.5, dibulatkan ke atas");
    }

    return calculatedPercent;
};

module.exports = {
    calculateDiscountAmount,
    calculateDiscountPercentage
};