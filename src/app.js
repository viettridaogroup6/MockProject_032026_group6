const express = require('express');
const { poolPromise, sql } = require('./config/db');
const app = express();
app.use(express.json());

// 1. GET
app.get('/api/virtual-services', async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request().query('SELECT * FROM VirtualServices');
        res.json({ status: 200, message: "Success", data: result.recordset });
    } catch (err) {
        res.status(500).json({ status: 500, message: err.message });
    }
});

// 2. POST
app.post('/api/virtual-services', async (req, res) => {
    const { name, price } = req.body;
    try {
        const pool = await poolPromise;
        await pool.request()
            .input('name', sql.NVarChar, name)
            .input('price', sql.Decimal(18, 2), price)
            .query('INSERT INTO VirtualServices (ServiceName, Price) VALUES (@name, @price)');
        res.status(201).json({ status: 201, message: "Created Successfully", data: null });
    } catch (err) {
        res.status(500).json({ status: 500, message: err.message });
    }
});

// 3. PUT
app.put('/api/virtual-services/:id', async (req, res) => {
    const { id } = req.params;
    const { name, price } = req.body;
    try {
        const pool = await poolPromise;
        await pool.request()
            .input('id', sql.Int, id)
            .input('name', sql.NVarChar, name)
            .input('price', sql.Decimal(18, 2), price)
            .query('UPDATE VirtualServices SET ServiceName = @name, Price = @price WHERE ID = @id');
        res.json({ status: 200, message: "Updated Successfully", data: null });
    } catch (err) {
        res.status(500).json({ status: 500, message: err.message });
    }
});

// 4. DELETE
app.delete('/api/virtual-services/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const pool = await poolPromise;
        await pool.request()
            .input('id', sql.Int, id)
            .query('DELETE FROM VirtualServices WHERE ID = @id');
        res.json({ status: 200, message: "Deleted Successfully", data: null });
    } catch (err) {
        res.status(500).json({ status: 500, message: err.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});