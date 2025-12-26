1. Create Database named hotelDB in mysql -> 'create database hotelDB;

2. Use that database -> 'use hotelDB'

3. create table named rooms ->

  create table rooms (
  id int auto_increment primary key,
  type varchar(50) not null,
  price decimal(10,2) not null,
  available boolean not null
);

4. Insert data into table ->

insert into rooms (type, price, available) values
('Single', 80, TRUE),
('Double', 120, FALSE),
('Suite', 250, TRUE),
('Single', 90, TRUE),
('Double', 140, TRUE),
('Suite', 300, FALSE),
('Single', 70, TRUE),
('Double', 110, TRUE);

5. Run commands -> 

-> first go inside frontend folder and follow these two steps
a. npm i 
b. npm run dev

-> then go inside backend folder in another integrated terminal and follow these three steps
a. npm init -y
b. npm i 
c. npm run dev