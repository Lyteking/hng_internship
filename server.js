const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3000;

const USER_DETAILS = {
    email: "lightebube751@gmail.com",
    name: "Ebube Light Ikechukwu",
    stack: "Node.js/Express"
};
const CAT_FACT_API_URL = "https://catfact.ninja/fact";

app.use((req, res, next) => {
    res.setHeader('Content-Type', 'application/json');
    next();
});

app.get('/me', async (req, res) => {
    let catFact = "Failed to fetch cat fact.";

    try {
        const response = await axios.get(CAT_FACT_API_URL, {
            timeout: 5000
        });
        
        if (response.data && response.data.fact) {
            catFact = response.data.fact;
        }

    } catch (error) {
        console.error("Error fetching cat fact:", error.message);
    }

    const timestamp = new Date().toISOString();

    const responseData = {
        status: "success",
        user: USER_DETAILS,
        timestamp: timestamp,
        fact: catFact
    };

    return res.status(200).json(responseData);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});