const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(`
        <html>
        <head>
            <title>BMI Calculator</title>
            <style>
                body {
                    font-family: Arial;
                    background: #f4f4f4;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                }
                .box {
                    background: white;
                    padding: 20px;
                    border-radius: 10px;
                    width: 300px;
                }
                input, button {
                    width: 100%;
                    margin: 10px 0;
                    padding: 8px;
                }
            </style>
        </head>
        <body>
            <div class="box">
                <h2>BMI Calculator</h2>
                <form method="POST" action="/calculate-bmi">
                    <input type="number" step="0.01" name="weight" placeholder="Weight (kg)" required>
                    <input type="number" step="0.01" name="height" placeholder="Height (m)" required>
                    <button type="submit">Calculate</button>
                </form>
            </div>
        </body>
        </html>
    `);
});

app.post('/calculate-bmi', (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);

    if (weight <= 0 || height <= 0) {
        return res.send("Invalid input");
    }

    const bmi = weight / (height * height);
    let category = "";
    let color = "";

    if (bmi < 18.5) {
        category = "Underweight";
        color = "blue";
    } else if (bmi < 24.9) {
        category = "Normal";
        color = "green";
    } else if (bmi < 29.9) {
        category = "Overweight";
        color = "orange";
    } else {
        category = "Obese";
        color = "red";
    }

    res.send(`
        <h2>Your BMI: ${bmi.toFixed(2)}</h2>
        <h3 style="color:${color}">${category}</h3>
        <a href="/">Back</a>
    `);
});

app.listen(3000, () => {
    console.log("Server started on port 3000");
});
