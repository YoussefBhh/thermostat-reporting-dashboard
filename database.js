const sqlite3 = require('sqlite3').verbose();
let sql;
let sql1;

// This will create 'emmet.db' in your project folder if it doesn't exist
let db = new sqlite3.Database('emmet.db', sqlite3.OPEN_READWRITE ,(err) => {
    if (err) {
        console.error(err.message);
    } else {
        console.log('Database created or opened successfully!');
    }
});



sql= 'CREATE TABLE IF NOT EXISTS DATA(ID INTEGER PRIMARY KEY,NOM VARCHAR(20) UNIQUE,VALUE INT)';
sql1="CREATE TABLE IF NOT EXISTS TABLEAU(ID INTEGER PRIMARY KEY,NOM VARCHAR(20) UNIQUE, VALUE VARCHAR(20))"
db.run(sql);
console.log("DATA has been created successfully!");
db.run(sql1);
console.log("TABLEAU has been created successfully!");
/*sql1="INSERT INTO TABLEAU(maison,NOM) VALUES(?,?)";
db.run(sql1,["maison1","0678 - POUDRIEREererg"],(err) => {
        if (err) {
        console.error(err.message);
    } else {
        console.log('data saved successfully!');
    }
});
sql="DELETE from DATA where ID=?";
/*db.run(sql,[11],(err) =>{
    if (err){
        console.error(err.message);
    }
});*/
sql="SELECT * FROM DATA ";
db.all(sql,[],(err,rows)=>{
    if (err) {
        console.log(err.message);
    }
    rows.forEach((row) =>{
        console.log(row);
        });
    
})
sql1="SELECT * FROM TABLEAU ";
db.all(sql1,[],(err,rows)=>{
    if (err) {
        console.log(err.message);
    }
    rows.forEach((row) =>{
        console.log(row);
        });
    
})

 module.exports=db;
