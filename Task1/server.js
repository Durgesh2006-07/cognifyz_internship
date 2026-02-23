const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.post('/submit', (req, res) => {
    const { name, email } = req.body;

    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Success</title>
        <style>
            body {
                margin: 0;
                font-family: Arial, sans-serif;
                background-color: #f4f6f9;
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100vh;
            }

            .container {
                background: #ffffff;
                padding: 30px 40px;
                border-radius: 8px;
                box-shadow: 0 8px 20px rgba(0,0,0,0.1);
                text-align: center;
                width: 350px;
            }

            h2 {
                color: #28a745;
                margin-bottom: 20px;
            }

            p {
                margin: 8px 0;
                color: #333;
            }

            .btn {
                display: inline-block;
                margin-top: 20px;
                padding: 8px 15px;
                background-color: #4e73df;
                color: white;
                text-decoration: none;
                border-radius: 5px;
                font-size: 14px;
            }

            .btn:hover {
                background-color: #2e59d9;
            }
        </style>
    </head>
    <body>

        <div class="container">
            <h2>✔ Form Submitted Successfully</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>

            <a href="/" class="btn">Go Back</a>
        </div>

    </body>
    </html>
    `);
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});