const express = require("express");
const app = express();
const PORT =process.env.PORT || 3000;
app.get("/", (req, res ) =>{
    res.json({
        mensagem: "API funcionando na NUVEM  🚀",
        status: "online"
    });
});
app.listen(PORT, () =>{
    console.log(`servidor rodando na porta ${PORT}`);
});
