const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const db=require("./database");

const app = express();
app.use(cors());             // allow frontend requests
app.use(express.json());     // parse JSON bodies

app.post("/save",(req, res) =>{
    const { DATA, TABLEAU } = req.body;

    const sqlData = "INSERT INTO DATA (NOM, VALUE) VALUES (?, ?) ON CONFLICT(NOM) DO UPDATE SET VALUE=excluded.VALUE";
    const sqlTableau = "INSERT INTO TABLEAU (NOM, VALUE) VALUES (?, ?) ON CONFLICT(NOM) DO UPDATE SET VALUE=excluded.VALUE";

    // Save DATA table
    const dataEntries = Object.entries(DATA || {});
    let dataCount = 0;

    if (dataEntries.length === 0) {
        processTableau(); // skip DATA if empty
    } else {
        dataEntries.forEach(([label, val]) => {
            db.run(sqlData, [label, val], err => {
                if (err) console.error("DATA error:", err.message);
                dataCount++;
                if (dataCount === dataEntries.length) {
                    processTableau();
                }
            });
        });
    }

    // Function to save TABLEAU table
    function processTableau() {
        const tableauEntries = Object.entries(TABLEAU || {});
        let tabCount = 0;

        if (tableauEntries.length === 0) return res.json({ success: true });

        tableauEntries.forEach(([id, val]) => {
            db.run(sqlTableau, [id, val], err => {
                if (err) console.error("TABLEAU error:", err.message);
                tabCount++;
                if (tabCount === tableauEntries.length) {
                    res.json({ success: true });
                }
            });
        });
    }

});



// test endpoint
app.get('/all', (req, res) => {
  db.all("SELECT * FROM DATA",[],(err,rows)=>{
    if (err) {
      return res.status(500).json({error:"DB error"})
    }
    res.json(rows);
  })
});

// start server
app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
