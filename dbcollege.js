const mysql = require("mysql2");

var connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "info123", // Replace with your MySQL password
    database: "college"
});

connection.connect(function(err){
    if(err) throw err;

    connection.query("select StudentName, English from marks", function(err, result, fields){
        if(err) throw err;
        console.log(result);
    });
});

connection.connect(function(err){
    if(err) throw err;

    connection.query("select FacultyName, Experience from faculty", function(err, result, fields){
        if(err) throw err;
        console.log(result);
    });
});

connection.connect(function(err){
    if(err) throw err;

    connection.query("select libraryName from library", function(err, result, fields){
        if(err) throw err;
        console.log(result);
    });
});

module.exports = connection;