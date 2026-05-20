const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.get('/api/test', (req, res) => {
    res.json({ message: 'Backend Shop FIFA đã hoạt động!' });
});

app.listen(PORT, () => {
    console.log(`[Backend] Server đang chạy tại: http://localhost:${PORT}`);
});
