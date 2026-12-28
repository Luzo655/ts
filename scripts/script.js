"use strict";
// 1. Enum
var DrinkSize;
(function (DrinkSize) {
    DrinkSize["Small"] = "S";
    DrinkSize["Medium"] = "M";
    DrinkSize["Large"] = "L";
})(DrinkSize || (DrinkSize = {}));
var OrderStatus;
(function (OrderStatus) {
    OrderStatus["New"] = "\u041D\u043E\u0432\u0435";
    OrderStatus["Paid"] = "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u0435";
    OrderStatus["Ready"] = "\u0413\u043E\u0442\u043E\u0432\u0435";
})(OrderStatus || (OrderStatus = {}));
// 2. Константи
const PRICES = {
    MILK: 15,
    SYRUP: 10,
    MEDIUM_EXTRA: 10,
    LARGE_EXTRA: 20,
};
// 4. Функції
function getDrinkPrice(drink) {
    let total = drink.basePrice;
    if (drink.size === DrinkSize.Medium) {
        total += PRICES.MEDIUM_EXTRA;
    }
    else if (drink.size === DrinkSize.Large) {
        total += PRICES.LARGE_EXTRA;
    }
    if (drink.withMilk) {
        total += PRICES.MILK;
    }
    if (drink.syrup) {
        total += PRICES.SYRUP;
    }
    return total;
}
function getOrderTotal(order, discountPercent = 0) {
    let subtotal = 0;
    for (const drink of order.drinks) {
        subtotal += getDrinkPrice(drink);
    }
    const discountAmount = (subtotal * discountPercent) / 100;
    const finalTotal = subtotal - discountAmount;
    return Math.round(finalTotal);
}
// 5. Перевірка
const order = {
    id: 1,
    customer: "Олена",
    status: OrderStatus.New,
    drinks: [
        { name: "Лате", basePrice: 60, size: DrinkSize.Large, withMilk: true, syrup: "ваніль" },
        { name: "Еспресо", basePrice: 45, size: DrinkSize.Small, withMilk: false },
    ],
};
console.log(getDrinkPrice(order.drinks[0])); // 105
console.log(getOrderTotal(order)); // 150
console.log(getOrderTotal(order, 10)); // 135
