1. Create Database named feedback_db in mysql -> 'create database feedback_db;

2. Use that database -> 'use feedback_db'

3. create table named feedbacks ->

  create table feedbacks (
  id bigint primary key auto_increment,
  name varcahr(100) not null,
  comment text not null,
  rating int not null,
  service varchar(100) not null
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
select * from feedbacks;

6. After this command you can witness the feedbacks given by user on particular services which is stored in database;