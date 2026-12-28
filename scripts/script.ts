// 1. Enum
enum DrinkSize {
    Small = "S",
    Medium = "M",
    Large = "L",
}

enum OrderStatus {
    New = "Нове",
    Paid = "Оплачене",
    Ready = "Готове",
}

// 2. Константи
const PRICES = {
    MILK: 15,
    SYRUP: 10,
    MEDIUM_EXTRA: 10,
    LARGE_EXTRA: 20,
} as const;

// 3. Інтерфейси
interface Drink {
    name: string;
    basePrice: number;
    size: DrinkSize;
    withMilk: boolean;
    syrup?: string;
}

interface Order {
    readonly id: number;
    customer: string;
    drinks: Drink[];
    status: OrderStatus;
}

// 4. Функції
function getDrinkPrice(drink: Drink): number {
    let total: number = drink.basePrice;

    if (drink.size === DrinkSize.Medium) {
        total += PRICES.MEDIUM_EXTRA;
    } else if (drink.size === DrinkSize.Large) {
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

function getOrderTotal(order: Order, discountPercent: number = 0): number {
    let subtotal: number = 0;

    for (const drink of order.drinks) {
        subtotal += getDrinkPrice(drink);
    }

    const discountAmount: number = (subtotal * discountPercent) / 100;
    const finalTotal: number = subtotal - discountAmount;

    return Math.round(finalTotal);
}

// 5. Перевірка
const order: Order = {
    id: 1,
    customer: "Олена",
    status: OrderStatus.New,
    drinks: [
        { name: "Лате", basePrice: 60, size: DrinkSize.Large, withMilk: true, syrup: "ваніль" },
        { name: "Еспресо", basePrice: 45, size: DrinkSize.Small, withMilk: false },
    ],
};

console.log(getDrinkPrice(order.drinks[0])); // 105
console.log(getOrderTotal(order));           // 150
console.log(getOrderTotal(order, 10));       // 135