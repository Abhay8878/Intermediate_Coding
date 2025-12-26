1. Create Database named restaurant_db in mysql -> 'create database restaurant_db;

2. Use that database -> 'use restaurant_db'

3. create table named guests ->

  create table menu (
  id int auto_increment primary key,
  name varchar(100) not null,
  category varchar(100),
  price decimal(10,2)
);


4. Run commands -> 

-> first go inside frontend folder and follow these two steps
a. npm i 
b. npm run dev

-> then go inside backend folder in another integrated terminal and follow these three steps
a. npm init -y
b. npm i 
c. npm run dev

5. After Inserting data through UI go inside mysql Server and run ->
select * from menu;

6. After this command you can witness the menu details like type, name and price in the database;