1. Create Database named guest_management in mysql -> 'create database guest_management;

2. Use that database -> 'use guest_management'

3. create table named guests ->

  create table guests (
  id int auto_increment primary key,
  name varcahr(100) not null,
  room varchar(20) not null,
  status ENUM('Checked-In', 'Checked-Out') default 'Checked-In',
  check_in_time datetime default CURRENT_TIMESTAMP,
  check_out_time datetime null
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
select * from guests;

6. After this command you can witness the guest details and checkin and checkout time in the database;