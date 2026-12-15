
const db = require("./db");

// Dummy customer data
const firstNames = [
    "Aarav", "Rahul", "Priya", "Asha", "Rohan",
    "Ananya", "Vikram", "Neha", "Karan", "Sneha",
    "Arjun", "Kavya", "Amit", "Pooja", "Ishaan"
];

const lastNames = [
    "Sharma", "Verma", "Gupta", "Kumar", "Singh",
    "Mehta", "Patel", "Yadav", "Malhotra", "Jain"
];

const cities = [
    "Delhi", "Mumbai", "Pune", "Bangalore",
    "Chennai", "Hyderabad", "Kolkata", "Jaipur",
    "Chandigarh", "Ludhiana", "Bhiwani", "Ambala"
];

function randomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function randomDate() {
    const start = new Date("2024-01-01");
    const end = new Date("2026-11-18");

    const date = new Date(
        start.getTime() +
        Math.random() * (end.getTime() - start.getTime())
    );

    return date.toISOString().split("T")[0];
}

async function seedCustomers() {
    try {
        // Check existing customer records
        const [result] = await db.promise().query(
            "SELECT COUNT(*) AS total FROM customers"
        );

        if (result[0].total > 0) {
            console.log(
                `Customers table already has ${result[0].total} records.`
            );
            console.log("No new records inserted.");
            return;
        }

        const totalCustomers = 10000;
        const batchSize = 500;

        for (let start = 1; start <= totalCustomers; start += batchSize) {
            const batch = [];

            for (
                let i = start;
                i < Math.min(start + batchSize, totalCustomers + 1);
                i++
            ) {
                const firstName = randomItem(firstNames);
                const lastName = randomItem(lastNames);

                const email =
                    `customer${String(i).padStart(5, "0")}@shopzone.test`;

                const phone =
                    `DUMMY${String(i).padStart(8, "0")}`;

                const city = randomItem(cities);
                const registrationDate = randomDate();

                const status =
                    Math.random() < 0.75 ? "Active" : "Inactive";

                batch.push([
                    firstName,
                    lastName,
                    email,
                    phone,
                    city,
                    registrationDate,
                    status
                ]);
            }

            await db.promise().query(
                `INSERT INTO customers
                (first_name, last_name, email, phone,
                city, registration_date, status)
                VALUES ?`,
                [batch]
            );

            console.log(
                `${Math.min(start + batchSize - 1, totalCustomers)} customers inserted`
            );
        }

        console.log("SUCCESS: 10,000 customers inserted!");
    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        db.end();
    }
}

seedCustomers();
