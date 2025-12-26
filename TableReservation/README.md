    1. Create Database named table_reservation in mysql -> 'create database table_reservation;

    2. Use that database -> 'use table_reservation'

    3. create table named tables ->

    create table tables(
        tableId Int not null auto_increment primary key,
        tableName text,
        tableType varchar(10));

    4. Insert data into table ->

    insert into tables( tableName, tableType)values
    ("A", "Window"),
    ("A", "Small"),
    ("B", "Large"),
    ("C", "Large"),
    ("B", "Window"),
    ("D", "Small"),
    ("A", "Small"),
    ("F", "Large"),
    ("E", "Window");

    5. Run commands -> 

    -> first go inside frontend folder and follow these two steps
    a. npm i 
    b. npm run dev

    -> then go inside backend folder in another integrated terminal and follow these three steps
    a. npm init -y
    b. npm i 
    c. npm run dev