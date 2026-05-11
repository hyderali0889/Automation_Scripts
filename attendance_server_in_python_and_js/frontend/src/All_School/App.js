import React, { useState, useEffect } from 'react';
import axios from 'axios';
import * as XLSX from 'xlsx'; // Install with: npm install xlsx
import './App.css';

const users = {
  'Admin Wing': 'password1',
  'Boys Wing Morning': 'password2',
  'Boys Wing Afternoon': 'password3',
  'Pre-School Wing Morning': 'password4',
  'Pre-School Wing Afternoon': 'password5',
  'Junior Wing Morning': 'password3',
  'Junior Wing Afternoon': 'password4',
  'Senior Girls Wing Morning': 'password5',
  'Senior Girls Wing Afternoon': 'password5',
};

const employeeData ={
"1" : {"Employee_ID " : "10001" , "Employee_Name" : "Wafaa Al Saeed" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"2" : {"Employee_ID " : "10002" , "Employee_Name" : "Hamidah  Khatoon" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"3" : {"Employee_ID " : "10003" , "Employee_Name" : "Saima Noreen " , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"4" : {"Employee_ID " : "10004" , "Employee_Name" : "Ambreen Shams Nauman" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"5" : {"Employee_ID " : "10005" , "Employee_Name" : "Aizaz  Ahmad Khan Rohila" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Morning"} ,
"6" : {"Employee_ID " : "10006" , "Employee_Name" : "Mohammad Yaqoob" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"7" : {"Employee_ID " : "10007" , "Employee_Name" : "Faisal Aziz Muhammad" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Morning"} ,
"8" : {"Employee_ID " : "10008" , "Employee_Name" : "Robina Ahmad" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"9" : {"Employee_ID " : "10009" , "Employee_Name" : "Muhammad Tanveer" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"10" : {"Employee_ID " : "10010" , "Employee_Name" : "Riffat Tasneem Jawed Ra" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"11" : {"Employee_ID " : "10011" , "Employee_Name" : "Tariq Mahmood Shams Ul H" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"12" : {"Employee_ID " : "10012" , "Employee_Name" : "Abdul Qadeer Sultan Moha" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Morning"} ,
"13" : {"Employee_ID " : "10013" , "Employee_Name" : "Hafed Jafar" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"14" : {"Employee_ID " : "10014" , "Employee_Name" : "Sahar Hanafi Abdullah A" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"15" : {"Employee_ID " : "10015" , "Employee_Name" : "Nazir Mohammad Gul Ahmed" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Morning"} ,
"16" : {"Employee_ID " : "10016" , "Employee_Name" : "Muhammad Naeem Akhtar Ak" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"17" : {"Employee_ID " : "10017" , "Employee_Name" : "Riffat Sukhera " , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"18" : {"Employee_ID " : "10018" , "Employee_Name" : "Muhammad Zubair Bag" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"19" : {"Employee_ID " : "10019" , "Employee_Name" : "Humaira Imran Muhammad " , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"20" : {"Employee_ID " : "10020" , "Employee_Name" : "Farah Hussain " , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"21" : {"Employee_ID " : "10021" , "Employee_Name" : "Manzoor Ahmad Abdul Kari" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"22" : {"Employee_ID " : "10022" , "Employee_Name" : "Aisha Saleem Chaudhary " , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"23" : {"Employee_ID " : "10023" , "Employee_Name" : "Salma Imran" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"24" : {"Employee_ID " : "10024" , "Employee_Name" : "Shafiq Hussain Syed Shau" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"25" : {"Employee_ID " : "10025" , "Employee_Name" : "Sohaib Ahmad  Muhammad Y" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"26" : {"Employee_ID " : "10026" , "Employee_Name" : "Lubna Shaheen Mohammad" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"27" : {"Employee_ID " : "10027" , "Employee_Name" : "Abdul Karim Allah Ditta" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"28" : {"Employee_ID " : "10028" , "Employee_Name" : "Farrukh Anis Rana Anis" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"29" : {"Employee_ID " : "10029" , "Employee_Name" : "Khawaja Riaz Ahmed" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"30" : {"Employee_ID " : "10030" , "Employee_Name" : "Motasim Sarwar  Khan Muh" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"31" : {"Employee_ID " : "10031" , "Employee_Name" : "Ayesha Lakmali Bandara " , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"32" : {"Employee_ID " : "10032" , "Employee_Name" : "Nafeesa Latif" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"33" : {"Employee_ID " : "10033" , "Employee_Name" : "Sadia Nergis Naveed Anj" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"34" : {"Employee_ID " : "10034" , "Employee_Name" : "Tasneem Hassan" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"35" : {"Employee_ID " : "10035" , "Employee_Name" : "Humaira sarfraz" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"36" : {"Employee_ID " : "10036" , "Employee_Name" : "Rehana Haroon Suleman" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"37" : {"Employee_ID " : "10037" , "Employee_Name" : "Sajida Sharif Niaz Ali" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"38" : {"Employee_ID " : "10038" , "Employee_Name" : "Farah Chodhary" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"39" : {"Employee_ID " : "10039" , "Employee_Name" : "Shakeel Ahmed  Mohammad " , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Morning"} ,
"40" : {"Employee_ID " : "10040" , "Employee_Name" : "Syed Mansoor Ali" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"41" : {"Employee_ID " : "10041" , "Employee_Name" : "Muhammad Mushtaq Khan" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Boys Wing Morning"} ,
"42" : {"Employee_ID " : "10042" , "Employee_Name" : "Shaista Jamil Qureshi" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"43" : {"Employee_ID " : "10043" , "Employee_Name" : "Ambreen Idress" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"44" : {"Employee_ID " : "10044" , "Employee_Name" : "Qudsiyyah Mahmoud  Baju" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"45" : {"Employee_ID " : "10045" , "Employee_Name" : "Roomana Mahmood Syed Ma" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"46" : {"Employee_ID " : "10046" , "Employee_Name" : "Muhammad Aaqib" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"47" : {"Employee_ID " : "10047" , "Employee_Name" : "MA Karen Nillos Guimbal" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"48" : {"Employee_ID " : "10048" , "Employee_Name" : "Seema Syed Masood Ali z" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"49" : {"Employee_ID " : "10049" , "Employee_Name" : "Sidrah Shirazi" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"50" : {"Employee_ID " : "10050" , "Employee_Name" : "Sonia Shamsher Aamir Sa" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"51" : {"Employee_ID " : "10051" , "Employee_Name" : "Syeda Huma Ali Syed Ali" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"52" : {"Employee_ID " : "10052" , "Employee_Name" : "Sami Ul Haq Mian" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Morning"} ,
"53" : {"Employee_ID " : "10053" , "Employee_Name" : "Nadia Musammar Akhtar N" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"54" : {"Employee_ID " : "10054" , "Employee_Name" : "Shanas Ismail" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"55" : {"Employee_ID " : "10055" , "Employee_Name" : "Amna Mansoor Mansoor Ra" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"56" : {"Employee_ID " : "10056" , "Employee_Name" : "Aftab Ahmed Khalil" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"57" : {"Employee_ID " : "10057" , "Employee_Name" : "Aisha Umair Umair Ahmad" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"58" : {"Employee_ID " : "10058" , "Employee_Name" : "Ayesha Mumtaz hassain C" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"59" : {"Employee_ID " : "10059" , "Employee_Name" : "Raazia Naseer Ahmed Nas" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"60" : {"Employee_ID " : "10060" , "Employee_Name" : "Shahida Rashid" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"61" : {"Employee_ID " : "10061" , "Employee_Name" : "Abdul Rauf Khan Inam Ull" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"62" : {"Employee_ID " : "10062" , "Employee_Name" : "Saqib Ur Rehman Takht Qu" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"63" : {"Employee_ID " : "10063" , "Employee_Name" : "Muhammad Riaz  Naseer " , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"64" : {"Employee_ID " : "10064" , "Employee_Name" : "Muhammad Ishtiaq Muhamma" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Morning"} ,
"65" : {"Employee_ID " : "10065" , "Employee_Name" : "Mahwish Rehman Najam Ul" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"66" : {"Employee_ID " : "10066" , "Employee_Name" : "Muhammad Irfan Ali Asgha" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"67" : {"Employee_ID " : "10067" , "Employee_Name" : "Syed Hassan Jamal Syed" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"68" : {"Employee_ID " : "10068" , "Employee_Name" : "Surriya Reveen" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"69" : {"Employee_ID " : "10069" , "Employee_Name" : "Erum Subhan" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"70" : {"Employee_ID " : "10070" , "Employee_Name" : "Huda Rizwan Muhammad Ri" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"71" : {"Employee_ID " : "10071" , "Employee_Name" : "Huma Atif Khawaja Atifu" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"72" : {"Employee_ID " : "10072" , "Employee_Name" : "Lubna Sabir" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"73" : {"Employee_ID " : "10073" , "Employee_Name" : "Rabia Rehman Abdul Rehm" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"74" : {"Employee_ID " : "10074" , "Employee_Name" : "Rehana Gulzar Gulzar Ah" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"75" : {"Employee_ID " : "10075" , "Employee_Name" : "Shahida Azmat Mahmmood" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"76" : {"Employee_ID " : "10076" , "Employee_Name" : "Shazia Shehzad" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"77" : {"Employee_ID " : "10077" , "Employee_Name" : "Sobia Amir Amir Shahzad" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"78" : {"Employee_ID " : "10078" , "Employee_Name" : "Uzma Khan Adnan Basit K" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"79" : {"Employee_ID " : "10079" , "Employee_Name" : "Irum Waseem Waseem Ahma" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"80" : {"Employee_ID " : "10080" , "Employee_Name" : "Jamila Laabed Al-A'naze" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"81" : {"Employee_ID " : "10081" , "Employee_Name" : "Nazia Saleem Bhatti Sal" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"82" : {"Employee_ID " : "10082" , "Employee_Name" : "Sajjad Ahmad Muhammad Iq" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"83" : {"Employee_ID " : "10083" , "Employee_Name" : "Ahmed Farooq" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"84" : {"Employee_ID " : "10084" , "Employee_Name" : "Faiza Akmal" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"85" : {"Employee_ID " : "10085" , "Employee_Name" : "Mustafa Abdullah Muhamma" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"86" : {"Employee_ID " : "10086" , "Employee_Name" : "Muhammad Arif Wazir Muha" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"87" : {"Employee_ID " : "10087" , "Employee_Name" : "Inamullah  Fazal  Raheem" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"88" : {"Employee_ID " : "10088" , "Employee_Name" : "Ambreen  Haroon haroon " , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"89" : {"Employee_ID " : "10089" , "Employee_Name" : "Hanif Mourshed  Miah" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"90" : {"Employee_ID " : "10090" , "Employee_Name" : "Ghula Mujtaba Nazir Ahme" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"91" : {"Employee_ID " : "10091" , "Employee_Name" : "Salma Tarig " , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"92" : {"Employee_ID " : "10092" , "Employee_Name" : "Salaha Bashir Mohammad " , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"93" : {"Employee_ID " : "10093" , "Employee_Name" : "Adnan Muzaffar Muzaffar " , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Morning"} ,
"94" : {"Employee_ID " : "10094" , "Employee_Name" : "Nadeem Iqbal Awan Khushi" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"95" : {"Employee_ID " : "10095" , "Employee_Name" : "Imrana Atif" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"96" : {"Employee_ID " : "10096" , "Employee_Name" : "Moeez Shahid Rasul Asgha" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Morning"} ,
"97" : {"Employee_ID " : "10097" , "Employee_Name" : "Muhammad  Rizwan S.M.Sad" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"98" : {"Employee_ID " : "10098" , "Employee_Name" : "Muhammad Omer Qayyum Abd" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"99" : {"Employee_ID " : "10099" , "Employee_Name" : "Muhammad Waqas Muhammad " , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Morning"} ,
"100" : {"Employee_ID " : "10100" , "Employee_Name" : "Tariq Haseeb Shaikh Hase" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"101" : {"Employee_ID " : "10101" , "Employee_Name" : "Khalid Usman Naseeb Ur " , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"102" : {"Employee_ID " : "10102" , "Employee_Name" : "Shahid Mahmood" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"103" : {"Employee_ID " : "10103" , "Employee_Name" : "Muhammad Sajid Khan Zama" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"104" : {"Employee_ID " : "10104" , "Employee_Name" : "Zoya Faisal Muhammad Fa" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"105" : {"Employee_ID " : "10105" , "Employee_Name" : "Tehseen Akhtar Sohail A" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"106" : {"Employee_ID " : "10106" , "Employee_Name" : "Florenda Pagaduan Aggui" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"107" : {"Employee_ID " : "10107" , "Employee_Name" : "Sadia Farooq" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"108" : {"Employee_ID " : "10108" , "Employee_Name" : "Muhammad Asif  Muhammad " , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"109" : {"Employee_ID " : "10109" , "Employee_Name" : "Lubna Nadeem Nadeem Iqba" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"110" : {"Employee_ID " : "10110" , "Employee_Name" : "Zahida Khatun" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"111" : {"Employee_ID " : "10111" , "Employee_Name" : "Hussain Shah" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"112" : {"Employee_ID " : "10112" , "Employee_Name" : "Ateeqa Arif Muhammad Ar" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"113" : {"Employee_ID " : "10113" , "Employee_Name" : "Kamran Ahmed Mirza" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"114" : {"Employee_ID " : "10114" , "Employee_Name" : "Muhamma Shahid Bakhsh El" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"115" : {"Employee_ID " : "10115" , "Employee_Name" : "Muhammad Arif Muhammad Y" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"116" : {"Employee_ID " : "10116" , "Employee_Name" : "Muhammed Saleem Khan Mun" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"117" : {"Employee_ID " : "10117" , "Employee_Name" : "Sandid Sajjad Sajjad Ahm" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"118" : {"Employee_ID " : "10118" , "Employee_Name" : "Summiya Mohammad Iltaf" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"119" : {"Employee_ID " : "10119" , "Employee_Name" : "Sumera Majeed Waseem Sa" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"120" : {"Employee_ID " : "10120" , "Employee_Name" : "Asfia Rahman Asif Hamee" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"121" : {"Employee_ID " : "10121" , "Employee_Name" : "Muhammad Ilyas Atiq Ulla" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"122" : {"Employee_ID " : "10122" , "Employee_Name" : "Ahoud Nashmi Al Moutair" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"123" : {"Employee_ID " : "10123" , "Employee_Name" : "Amna Khan Muhammad Abid" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"124" : {"Employee_ID " : "10124" , "Employee_Name" : "Gull-e- Zahra Syed Mohs" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"125" : {"Employee_ID " : "10125" , "Employee_Name" : "May Ibrahim Taha Ibrahi" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"126" : {"Employee_ID " : "10126" , "Employee_Name" : "Nazma Nouman Nouman Sha" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"127" : {"Employee_ID " : "10127" , "Employee_Name" : "Sadaf Mansoor Aamir Man" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"128" : {"Employee_ID " : "10128" , "Employee_Name" : "Sobia Javoad" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"129" : {"Employee_ID " : "10129" , "Employee_Name" : "Ahmed Sajjad Qazi" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Morning"} ,
"130" : {"Employee_ID " : "10130" , "Employee_Name" : "Sayyeda Zainub Anwer Ra" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"131" : {"Employee_ID " : "10131" , "Employee_Name" : "Aeshah Nan" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"132" : {"Employee_ID " : "10132" , "Employee_Name" : "Faria Ahmer khan" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"133" : {"Employee_ID " : "10133" , "Employee_Name" : "Naveen Gul" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"134" : {"Employee_ID " : "10134" , "Employee_Name" : "Abeer Ahme" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"135" : {"Employee_ID " : "10135" , "Employee_Name" : "Maryam Mohammed Idris" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"136" : {"Employee_ID " : "10136" , "Employee_Name" : "Lubna Sadiqi" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"137" : {"Employee_ID " : "10137" , "Employee_Name" : "Abida Ahmed" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"138" : {"Employee_ID " : "10138" , "Employee_Name" : "Kishwar Fatima Muhamad " , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"139" : {"Employee_ID " : "10139" , "Employee_Name" : "Bushra Ishaq Muhammad I" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"140" : {"Employee_ID " : "10140" , "Employee_Name" : "Shaista Humayyun" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"141" : {"Employee_ID " : "10141" , "Employee_Name" : "Khizrah Imran Ahmad" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"142" : {"Employee_ID " : "10142" , "Employee_Name" : "Uzma Khalid Muhammad Kh" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"143" : {"Employee_ID " : "10143" , "Employee_Name" : "Fakiha Hassan" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"144" : {"Employee_ID " : "10144" , "Employee_Name" : "Khadijah Rafiq Ahmed" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"145" : {"Employee_ID " : "10145" , "Employee_Name" : "Maryam Alshaikh" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"146" : {"Employee_ID " : "10146" , "Employee_Name" : "Saadia Shiraz Shiraz Sa" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"147" : {"Employee_ID " : "10147" , "Employee_Name" : "Tasneem Zahra Sarfaraz " , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"148" : {"Employee_ID " : "10148" , "Employee_Name" : "Zainab Glam Mustafa" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"149" : {"Employee_ID " : "10149" , "Employee_Name" : "Aaisha  Chaudhary" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"150" : {"Employee_ID " : "10150" , "Employee_Name" : "Sadia adnan Muhammad Ad" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"151" : {"Employee_ID " : "10151" , "Employee_Name" : "Shumaila Syed Asim Safi" , "Wing_1" : "Junior Wing After Noon" , "Wing_2" : "Junior Wing After Noon"} ,
"152" : {"Employee_ID " : "10152" , "Employee_Name" : "Sameera Mohammad Ali" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"153" : {"Employee_ID " : "10153" , "Employee_Name" : "Sadaf Chohan" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"154" : {"Employee_ID " : "10154" , "Employee_Name" : "Seada Meqbel Ali" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"155" : {"Employee_ID " : "10155" , "Employee_Name" : "Ammara Fayyaz" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"156" : {"Employee_ID " : "10156" , "Employee_Name" : "Azba Nasim Haris Haris " , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"157" : {"Employee_ID " : "10157" , "Employee_Name" : "Farah Tariq Tariq Mehmo" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"158" : {"Employee_ID " : "10158" , "Employee_Name" : "Fauzia Ahmad Muhammad A" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"159" : {"Employee_ID " : "10159" , "Employee_Name" : "Iffat jahan mohamed han" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"160" : {"Employee_ID " : "10160" , "Employee_Name" : "Kamran Ahmad Habib Gul" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"161" : {"Employee_ID " : "10161" , "Employee_Name" : "Khalid Mahmood Muhammad " , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"162" : {"Employee_ID " : "10162" , "Employee_Name" : "Khalida Junaid Muhammad" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"163" : {"Employee_ID " : "10163" , "Employee_Name" : "Khalida parveen M. Akht" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"164" : {"Employee_ID " : "10164" , "Employee_Name" : "Tahira Saqib Najmus Saq" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"165" : {"Employee_ID " : "10165" , "Employee_Name" : "Tehmina Ejaz Ejaz Hanif" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"166" : {"Employee_ID " : "10166" , "Employee_Name" : "Hafeezan Mai Muhammad S" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Junior Wing After Noon"} ,
"167" : {"Employee_ID " : "10167" , "Employee_Name" : "Saleem  Ahmad" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"168" : {"Employee_ID " : "10168" , "Employee_Name" : "Aqsa Amir" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"169" : {"Employee_ID " : "10169" , "Employee_Name" : "Fiaz bibi Ahmed " , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"170" : {"Employee_ID " : "10170" , "Employee_Name" : "Awais Uddin Khan Akeel A" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"171" : {"Employee_ID " : "10171" , "Employee_Name" : "Muhammad Sajid Aseem Kha" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"172" : {"Employee_ID " : "10172" , "Employee_Name" : "Nadeem  Ahmed Abdul Qayy" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"173" : {"Employee_ID " : "10173" , "Employee_Name" : "Sadia Omer Omer Sadiq" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"174" : {"Employee_ID " : "10174" , "Employee_Name" : "Ghani Rahman Sher Rahman" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"175" : {"Employee_ID " : "10175" , "Employee_Name" : "Shela Rohi Mahmood" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"176" : {"Employee_ID " : "10176" , "Employee_Name" : "Umar Farooq Mehmoud Ul H" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"177" : {"Employee_ID " : "10177" , "Employee_Name" : "Bazgha Ayub Moeez Shahi" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"178" : {"Employee_ID " : "10178" , "Employee_Name" : "Humera  Mairaj Muhammad" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"179" : {"Employee_ID " : "10179" , "Employee_Name" : "Madeeha Adeel Kunwar Ad" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"180" : {"Employee_ID " : "10180" , "Employee_Name" : "Muhammad Imran Haji Muha" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"181" : {"Employee_ID " : "10181" , "Employee_Name" : "Saba Afzal Muhammad Af" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"182" : {"Employee_ID " : "10182" , "Employee_Name" : "Safiah Abdul Wahid" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"183" : {"Employee_ID " : "10183" , "Employee_Name" : "Samina Ashraf Muhammad " , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"184" : {"Employee_ID " : "10184" , "Employee_Name" : "Sana Saddag " , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Pre-School Wing Evening"} ,
"185" : {"Employee_ID " : "10185" , "Employee_Name" : "Sedrah Abdul Wahid" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"186" : {"Employee_ID " : "10186" , "Employee_Name" : "Sobia Zafar Allah ditta" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"187" : {"Employee_ID " : "10187" , "Employee_Name" : "Mussarat Bibi" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"188" : {"Employee_ID " : "10188" , "Employee_Name" : "Ayesha Faheem Khawaja M" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"189" : {"Employee_ID " : "10189" , "Employee_Name" : "Mamoona Safdar Muhammad " , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"190" : {"Employee_ID " : "10190" , "Employee_Name" : "Shaista Ashraf Abdul Gh" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"191" : {"Employee_ID " : "10191" , "Employee_Name" : "Balqees Akhtar Waheed A" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"192" : {"Employee_ID " : "10192" , "Employee_Name" : "Sadiyyah Shahid" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"193" : {"Employee_ID " : "10193" , "Employee_Name" : "Areeba Ikram Ikram Ella" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"194" : {"Employee_ID " : "10194" , "Employee_Name" : "Farzana Muhammad Zamir" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"195" : {"Employee_ID " : "10195" , "Employee_Name" : "Kiran Waqar Waqar Ahmed" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"196" : {"Employee_ID " : "10196" , "Employee_Name" : "Saliha Amir" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"197" : {"Employee_ID " : "10197" , "Employee_Name" : "Muqdas Hafeez Ur Rahman" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"198" : {"Employee_ID " : "10198" , "Employee_Name" : "Shafiqa Sohail" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"199" : {"Employee_ID " : "10199" , "Employee_Name" : "Tereem Fatima " , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"200" : {"Employee_ID " : "10200" , "Employee_Name" : "Rubina Bashir Irfan Raf" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"201" : {"Employee_ID " : "10201" , "Employee_Name" : "Sehrish Abdul Razzaq" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"202" : {"Employee_ID " : "10202" , "Employee_Name" : "Arif Karim" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"203" : {"Employee_ID " : "10203" , "Employee_Name" : "Sher Muhammad Muhammad A" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Morning"} ,
"204" : {"Employee_ID " : "10204" , "Employee_Name" : "Syeda Fizza Safdar" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"205" : {"Employee_ID " : "10205" , "Employee_Name" : "Mubashraa Abdul Ghaffar" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"206" : {"Employee_ID " : "10206" , "Employee_Name" : "Arig Syed Hussaini " , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"207" : {"Employee_ID " : "10207" , "Employee_Name" : "Laieba Zahid" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"208" : {"Employee_ID " : "10208" , "Employee_Name" : "Seemab Hasan Shafique" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"209" : {"Employee_ID " : "10209" , "Employee_Name" : "Fatma Ghulam Mustufa Gh" , "Wing_1" : "Junior Wing After Noon" , "Wing_2" : "Junior Wing After Noon"} ,
"210" : {"Employee_ID " : "10210" , "Employee_Name" : "Nida Faisal" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"211" : {"Employee_ID " : "10211" , "Employee_Name" : "Humaira Ahmad" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"212" : {"Employee_ID " : "10212" , "Employee_Name" : "Lubna Mansoor Ahmed" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"213" : {"Employee_ID " : "10213" , "Employee_Name" : "Nuzhat Afreen Arif Reaz" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"214" : {"Employee_ID " : "10214" , "Employee_Name" : "Sadaf Umair Muhammad Um" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"215" : {"Employee_ID " : "10215" , "Employee_Name" : "Syeda Mehwish Chishty" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"216" : {"Employee_ID " : "10216" , "Employee_Name" : "Tabinda Tariq Latif" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"217" : {"Employee_ID " : "10217" , "Employee_Name" : "Wajeeha Zanib Mazhar Hu" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"218" : {"Employee_ID " : "10218" , "Employee_Name" : "Kanzea Kalil Ahmed" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"219" : {"Employee_ID " : "10219" , "Employee_Name" : "Mehnaz Yousuf Habib Ull" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"220" : {"Employee_ID " : "10220" , "Employee_Name" : "Misbah Khan muhammad Us" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"221" : {"Employee_ID " : "10221" , "Employee_Name" : "Muhammad Kashif Muhammad" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"222" : {"Employee_ID " : "10222" , "Employee_Name" : "Samira Hussain Mushtaq" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"223" : {"Employee_ID " : "10223" , "Employee_Name" : "Javeria Khurram khurram" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"224" : {"Employee_ID " : "10224" , "Employee_Name" : "Muhammad Intekhab Ahmed " , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"225" : {"Employee_ID " : "10225" , "Employee_Name" : "Muminah Shaikh" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"226" : {"Employee_ID " : "10226" , "Employee_Name" : "Naila Naz Mohammad Asad" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"227" : {"Employee_ID " : "10227" , "Employee_Name" : "Shaista Aslam Saghir Ah" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"228" : {"Employee_ID " : "10228" , "Employee_Name" : "Shaheen Afzal Malik Sha" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"229" : {"Employee_ID " : "10229" , "Employee_Name" : "Rabia Sultana Rehmat Ul" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"230" : {"Employee_ID " : "10230" , "Employee_Name" : "Rafia Salman Salman Ali" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"231" : {"Employee_ID " : "10231" , "Employee_Name" : "Asmara Akbar Akbar Nave" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"232" : {"Employee_ID " : "10232" , "Employee_Name" : "Fatima Syed Moiz Uddin" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"233" : {"Employee_ID " : "10233" , "Employee_Name" : "Beshara Abdul Ghafar" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"234" : {"Employee_ID " : "10234" , "Employee_Name" : "Farah Naveed Naveed Mus" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"235" : {"Employee_ID " : "10235" , "Employee_Name" : "Noor Ul Sabah A.K. Abdu" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"236" : {"Employee_ID " : "10236" , "Employee_Name" : "Amal Khan Abdul Shahid " , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"237" : {"Employee_ID " : "10237" , "Employee_Name" : "Qurat Ul Ain Fatima Abb" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"238" : {"Employee_ID " : "10238" , "Employee_Name" : "Syeda Unber Nasim Abid " , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"239" : {"Employee_ID " : "10239" , "Employee_Name" : "Asrar Iftikhar Iftikhar " , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"240" : {"Employee_ID " : "10240" , "Employee_Name" : "Rahim Ullah Fazal Wahid" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"241" : {"Employee_ID " : "10241" , "Employee_Name" : "Ghazala Tasneem Syed" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"242" : {"Employee_ID " : "10242" , "Employee_Name" : "Sajida Khalid " , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"243" : {"Employee_ID " : "10243" , "Employee_Name" : "Almas Afzal Malik Muham" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"244" : {"Employee_ID " : "10244" , "Employee_Name" : "Samira Anwar" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"245" : {"Employee_ID " : "10245" , "Employee_Name" : "Shumaila Ashraf" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"246" : {"Employee_ID " : "10246" , "Employee_Name" : "Wardah Abdul Hamid" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"247" : {"Employee_ID " : "10247" , "Employee_Name" : "Misbah Rehman" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"248" : {"Employee_ID " : "10248" , "Employee_Name" : "Samina  Minhas Tariq Meh" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"249" : {"Employee_ID " : "10249" , "Employee_Name" : "Alveena Nauman Muhammad" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"250" : {"Employee_ID " : "10250" , "Employee_Name" : "Muhammad Shafique Qadir " , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"251" : {"Employee_ID " : "10251" , "Employee_Name" : "Aamir Saleem Saleem Ud D" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"252" : {"Employee_ID " : "10252" , "Employee_Name" : "Sarah  Ali " , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"253" : {"Employee_ID " : "10253" , "Employee_Name" : "Muhammad Boota Nazir Ahm" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Boys Wing Morning"} ,
"254" : {"Employee_ID " : "10254" , "Employee_Name" : "Anum Mohammad " , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"255" : {"Employee_ID " : "10255" , "Employee_Name" : "Saba Siddig " , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"256" : {"Employee_ID " : "10256" , "Employee_Name" : "Hadia Barwza" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"257" : {"Employee_ID " : "10257" , "Employee_Name" : "Mariam Muzzammal Ghaffa" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"258" : {"Employee_ID " : "10258" , "Employee_Name" : "Madiha  Pervez Muhammad" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"259" : {"Employee_ID " : "10259" , "Employee_Name" : "Abdullah Dawood Haq Naw" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"260" : {"Employee_ID " : "10260" , "Employee_Name" : "Noreen Khawer Khawer Sal" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"261" : {"Employee_ID " : "10261" , "Employee_Name" : "Aisha Qadeer " , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"262" : {"Employee_ID " : "10262" , "Employee_Name" : "Wajiha Omer Omer Saeed" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"263" : {"Employee_ID " : "10263" , "Employee_Name" : "Sayyeda Sanam H.S. Tahir" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"264" : {"Employee_ID " : "10264" , "Employee_Name" : "Saud Bin Abdul Muhsin " , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"265" : {"Employee_ID " : "10265" , "Employee_Name" : "Arsheed Ali Masit Khan" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"266" : {"Employee_ID " : "10266" , "Employee_Name" : "Durriya Waqas" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"267" : {"Employee_ID " : "10267" , "Employee_Name" : "Fareeha Fareeha Imran S" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"268" : {"Employee_ID " : "10268" , "Employee_Name" : "Halah Sulaiman" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"269" : {"Employee_ID " : "10269" , "Employee_Name" : "Hina Babar Babar " , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"270" : {"Employee_ID " : "10270" , "Employee_Name" : "Hina Khurram Khurram Sh" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"271" : {"Employee_ID " : "10271" , "Employee_Name" : "Khadja Imran Ahmad" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"272" : {"Employee_ID " : "10272" , "Employee_Name" : "Kishwar Fatima Muhammad" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"273" : {"Employee_ID " : "10273" , "Employee_Name" : "Maryam Bakhsh" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"274" : {"Employee_ID " : "10274" , "Employee_Name" : "Nadia Ishrat Ali  Saif " , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"275" : {"Employee_ID " : "10275" , "Employee_Name" : "Sidra Rafiq  Jawad Yous" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"276" : {"Employee_ID " : "10276" , "Employee_Name" : "Sidrah Javed Choudhry" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"277" : {"Employee_ID " : "10277" , "Employee_Name" : "Uzma Imran Muhammad Imr" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"278" : {"Employee_ID " : "10278" , "Employee_Name" : "Wardah  Sultan Mehmood" , "Wing_1" : "Junior Wing After Noon" , "Wing_2" : "Junior Wing After Noon"} ,
"279" : {"Employee_ID " : "10279" , "Employee_Name" : "Zunaira Abbas Syed Abba" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"280" : {"Employee_ID " : "10280" , "Employee_Name" : "Adeela Rashid" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"281" : {"Employee_ID " : "10281" , "Employee_Name" : "Amna Mahid" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"282" : {"Employee_ID " : "10282" , "Employee_Name" : "Fatima Tuzzuhra Anzaar " , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"283" : {"Employee_ID " : "10283" , "Employee_Name" : "Sahrish Zaib Muhammad S" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"284" : {"Employee_ID " : "10284" , "Employee_Name" : "Kaiaat Fatima " , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"285" : {"Employee_ID " : "10285" , "Employee_Name" : "Sabiqa Batool Imran Ali" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"286" : {"Employee_ID " : "10286" , "Employee_Name" : "Saima Hina Ghulam Mujta" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Morning"} ,
"287" : {"Employee_ID " : "10287" , "Employee_Name" : "Anam Mahmood Bilal Nasee" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Morning"} ,
"288" : {"Employee_ID " : "10288" , "Employee_Name" : "Shamaila Abdul  Wahab Ab" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Morning"} ,
"289" : {"Employee_ID " : "10289" , "Employee_Name" : "Mariam Zamani Raza Raza" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"290" : {"Employee_ID " : "10290" , "Employee_Name" : "Hafsah Adeel Qureshi Ad" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"291" : {"Employee_ID " : "10291" , "Employee_Name" : "Bakhtar Qasem" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"292" : {"Employee_ID " : "10292" , "Employee_Name" : "Abeera Aslam Irfan Shau" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"293" : {"Employee_ID " : "10293" , "Employee_Name" : "Shagufta  Taimoor Taimo" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"294" : {"Employee_ID " : "10294" , "Employee_Name" : "Noshad  Khan Zardad Khan" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"295" : {"Employee_ID " : "10295" , "Employee_Name" : "Mandali Khan Sharif Khan" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Morning"} ,
"296" : {"Employee_ID " : "10296" , "Employee_Name" : "Sundus Qasim Qasim Ifti" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"297" : {"Employee_ID " : "10297" , "Employee_Name" : "Alvina Farid  Abdul Far" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"298" : {"Employee_ID " : "10298" , "Employee_Name" : "Meera Salman Salman Wah" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"299" : {"Employee_ID " : "10299" , "Employee_Name" : "Javeria Malik Anique Ah" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"300" : {"Employee_ID " : "10300" , "Employee_Name" : "Nuzhat Waseem Muhammad " , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"301" : {"Employee_ID " : "10301" , "Employee_Name" : "Sumaira Tufail Muhammad" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"302" : {"Employee_ID " : "10302" , "Employee_Name" : "Khadija Nawaz" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"303" : {"Employee_ID " : "10303" , "Employee_Name" : "Safa Malak" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"304" : {"Employee_ID " : "10304" , "Employee_Name" : "Sareen Mustafa" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"305" : {"Employee_ID " : "10305" , "Employee_Name" : "Madiha Anam Muhammad Sa" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"306" : {"Employee_ID " : "10306" , "Employee_Name" : "Aiza Waqas Waqas Ahmad" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"307" : {"Employee_ID " : "10307" , "Employee_Name" : "Iram Minhas Muhammad Mi" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"308" : {"Employee_ID " : "10308" , "Employee_Name" : "Haba Ashraf Jenjueh" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"309" : {"Employee_ID " : "10309" , "Employee_Name" : "Iffat Khalid Muhammad Kh" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"310" : {"Employee_ID " : "10310" , "Employee_Name" : "Zainab Rizwan" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"311" : {"Employee_ID " : "10311" , "Employee_Name" : "Syeda Narjis Hussain" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"312" : {"Employee_ID " : "10312" , "Employee_Name" : "Shamim Aqbal" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"313" : {"Employee_ID " : "10313" , "Employee_Name" : "Nazia Asif Muhammad Asif" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"314" : {"Employee_ID " : "10314" , "Employee_Name" : "Asinaz Ali" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"315" : {"Employee_ID " : "10315" , "Employee_Name" : "Fakhira Waqas Waqas Ahma" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"316" : {"Employee_ID " : "10316" , "Employee_Name" : "Roma Razzaq Abdul Latif" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"317" : {"Employee_ID " : "10317" , "Employee_Name" : "Samia Siddique Tehseen " , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"318" : {"Employee_ID " : "10318" , "Employee_Name" : "Urooj Mujtaba Ul Haque" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"319" : {"Employee_ID " : "10319" , "Employee_Name" : "Zoya Naeem Naeem Javaid" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"320" : {"Employee_ID " : "10320" , "Employee_Name" : "Khawlah hafiz Abdul Wah" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"321" : {"Employee_ID " : "10321" , "Employee_Name" : "Faria Usman Usman  Muni" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"322" : {"Employee_ID " : "10322" , "Employee_Name" : "Asima Mahmood Muhammad " , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"323" : {"Employee_ID " : "10323" , "Employee_Name" : "Namra Syed Aamir Amir H" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"324" : {"Employee_ID " : "10324" , "Employee_Name" : "Reem Waheed Waheed Akht" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"325" : {"Employee_ID " : "10325" , "Employee_Name" : "Zakiya Amanullah" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"326" : {"Employee_ID " : "10326" , "Employee_Name" : "Sadaf Naz Muhammad Yasi" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"327" : {"Employee_ID " : "10327" , "Employee_Name" : "Nauman Amin Qureshi Muh" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"328" : {"Employee_ID " : "10328" , "Employee_Name" : "Syedah hafsah Wahida M." , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"329" : {"Employee_ID " : "10329" , "Employee_Name" : "Salman Sadi" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Morning"} ,
"330" : {"Employee_ID " : "10330" , "Employee_Name" : "Ayesha Ikram" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"331" : {"Employee_ID " : "10331" , "Employee_Name" : "Amina Mahboob Mahboob A" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Junior Wing After Noon"} ,
"332" : {"Employee_ID " : "10332" , "Employee_Name" : "Sadia Riaz Ahmed Barkat" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"333" : {"Employee_ID " : "10333" , "Employee_Name" : "Raffia Sultana sultan m" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"334" : {"Employee_ID " : "10334" , "Employee_Name" : "Muhammad Naeem Akhtar az" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"335" : {"Employee_ID " : "10335" , "Employee_Name" : "Madiha iqbal Muhammad M" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"336" : {"Employee_ID " : "10336" , "Employee_Name" : "Ghulam Fatima Akhlaque A" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"337" : {"Employee_ID " : "10337" , "Employee_Name" : "Hira Fatima Ahsan Abbas" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"338" : {"Employee_ID " : "10338" , "Employee_Name" : "Shehrish Said" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"339" : {"Employee_ID " : "10339" , "Employee_Name" : "Faiza mazhar Jamil Bin " , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"340" : {"Employee_ID " : "10340" , "Employee_Name" : "Asra husain Muhammad Bi" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"341" : {"Employee_ID " : "10341" , "Employee_Name" : "Bushra Khalid H. Javed " , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"342" : {"Employee_ID " : "10342" , "Employee_Name" : "Fizza Shoaib Ammar Wasi" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"343" : {"Employee_ID " : "10343" , "Employee_Name" : "Mahwish Anwar Adeel Ajm" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"344" : {"Employee_ID " : "10344" , "Employee_Name" : "Wardah Jamil" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"345" : {"Employee_ID " : "10345" , "Employee_Name" : "Madiha Sohail Muhammad S" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Morning"} ,
"346" : {"Employee_ID " : "10346" , "Employee_Name" : "Nazia Sadaf" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"347" : {"Employee_ID " : "10347" , "Employee_Name" : "Ghazala Arshad Muhammad" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"348" : {"Employee_ID " : "10348" , "Employee_Name" : "Huda Arif Muhammad Arif" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"349" : {"Employee_ID " : "10349" , "Employee_Name" : "Nawaal Irfan Irfan Ahma" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"350" : {"Employee_ID " : "10350" , "Employee_Name" : "City Security For Securi" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"351" : {"Employee_ID " : "10351" , "Employee_Name" : "Javed  Famannal" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"352" : {"Employee_ID " : "10352" , "Employee_Name" : "Farzana Yasmin Mohammad" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"353" : {"Employee_ID " : "10353" , "Employee_Name" : "Marily Mendoza Regino" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"354" : {"Employee_ID " : "10354" , "Employee_Name" : "Siham Chebli" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"355" : {"Employee_ID " : "10355" , "Employee_Name" : "Sidra Gulam" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"356" : {"Employee_ID " : "10356" , "Employee_Name" : "Samya Fath Mohammed" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"357" : {"Employee_ID " : "10357" , "Employee_Name" : "Sulaiman Bakhsh Khan" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"358" : {"Employee_ID " : "10358" , "Employee_Name" : "Uzma Tablasum Abeedulla" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"359" : {"Employee_ID " : "10359" , "Employee_Name" : "Esha Saud" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"360" : {"Employee_ID " : "10360" , "Employee_Name" : "Rani Bibi  Sultan Ahmed" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"361" : {"Employee_ID " : "10361" , "Employee_Name" : "Samirah Othman" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"362" : {"Employee_ID " : "10362" , "Employee_Name" : "Sitisaroh Atim" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"363" : {"Employee_ID " : "10363" , "Employee_Name" : "Atibah Abdul Shakoor" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"364" : {"Employee_ID " : "10364" , "Employee_Name" : "Laila Mustafa Qureshi S" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"365" : {"Employee_ID " : "10365" , "Employee_Name" : "Rabiya Farooq" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"366" : {"Employee_ID " : "10366" , "Employee_Name" : "Warda Muhammad Latif Us" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"367" : {"Employee_ID " : "10367" , "Employee_Name" : "Mehwish Ghazal Shams Sh" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"368" : {"Employee_ID " : "10368" , "Employee_Name" : "Sidra Jamil Haseeb Ahmed" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"369" : {"Employee_ID " : "10369" , "Employee_Name" : "Amen Binte Sohail Sohai" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"370" : {"Employee_ID " : "10370" , "Employee_Name" : "Fatima Ibad Ahmed" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"371" : {"Employee_ID " : "10371" , "Employee_Name" : "Rabia Tauseef Tauseef S" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"372" : {"Employee_ID " : "10372" , "Employee_Name" : "Faezh Btol Ahmd Ahmed" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"373" : {"Employee_ID " : "10373" , "Employee_Name" : "Raida Khan " , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"374" : {"Employee_ID " : "10374" , "Employee_Name" : "Bushra Khan" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"375" : {"Employee_ID " : "10375" , "Employee_Name" : "Hina Shouab Shouab Atiqu" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"376" : {"Employee_ID " : "10376" , "Employee_Name" : "Najwa Muhammad Farooq" , "Wing_1" : "Boys Wing Afternoon" , "Wing_2" : "Boys Wing Afternoon"} ,
"377" : {"Employee_ID " : "10377" , "Employee_Name" : "Shazia Fayyaz" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"378" : {"Employee_ID " : "10378" , "Employee_Name" : "Tooba Shakil Syed Shakil" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"379" : {"Employee_ID " : "10379" , "Employee_Name" : "Rahat Qasim Qasim Ali" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"380" : {"Employee_ID " : "10380" , "Employee_Name" : "Ayesha Shahid Atif Sale" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"381" : {"Employee_ID " : "10381" , "Employee_Name" : "Khadija Mohammed Saeed N" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"382" : {"Employee_ID " : "10382" , "Employee_Name" : "Dr. Sibeela Roohi Ahmed" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"383" : {"Employee_ID " : "10383" , "Employee_Name" : "Sumaira Hussain Babar M" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"384" : {"Employee_ID " : "10384" , "Employee_Name" : "Amteaz Rahman" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"385" : {"Employee_ID " : "10385" , "Employee_Name" : "Mariam Iqbal Nouman Ala" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"386" : {"Employee_ID " : "10386" , "Employee_Name" : "Sarah Maqsud khan" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"387" : {"Employee_ID " : "10387" , "Employee_Name" : "Anum Hassan Khawaja Has" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"388" : {"Employee_ID " : "10388" , "Employee_Name" : "Afshan Hayat Khan Abdul" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"389" : {"Employee_ID " : "10389" , "Employee_Name" : "Muhammad Kashif Ikram M" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"390" : {"Employee_ID " : "10390" , "Employee_Name" : "Habib Ur Rahman Baghor" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"391" : {"Employee_ID " : "10391" , "Employee_Name" : "Sidra Malik Muhammad Ri" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"392" : {"Employee_ID " : "10392" , "Employee_Name" : "Zenab Aamir Aamir Nazir" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"393" : {"Employee_ID " : "10393" , "Employee_Name" : "Mahmuda Akter Ali Jinna" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"394" : {"Employee_ID " : "10394" , "Employee_Name" : "Tayyeba Amjad Muhammad S" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Morning"} ,
"395" : {"Employee_ID " : "10395" , "Employee_Name" : "Abdullah Iqbal" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Morning"} ,
"396" : {"Employee_ID " : "10396" , "Employee_Name" : "Rehan Ullah Muhammad Iqb" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"397" : {"Employee_ID " : "10397" , "Employee_Name" : "Rohma Arshad Faruqe" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"398" : {"Employee_ID " : "10398" , "Employee_Name" : "Arman Mia" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"399" : {"Employee_ID " : "10399" , "Employee_Name" : "Nobe Hosan" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"400" : {"Employee_ID " : "10400" , "Employee_Name" : "Madiha Zafar Alvi" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"401" : {"Employee_ID " : "10401" , "Employee_Name" : "Samia ikhlaq" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"402" : {"Employee_ID " : "10402" , "Employee_Name" : "Muhammad Shahzad haider" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"403" : {"Employee_ID " : "10403" , "Employee_Name" : "Samiyah Jamil Akhtar" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"404" : {"Employee_ID " : "10404" , "Employee_Name" : "Hira Masood" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"405" : {"Employee_ID " : "10405" , "Employee_Name" : "Arisha Khan" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"406" : {"Employee_ID " : "10406" , "Employee_Name" : "Mehwish Khawaja" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"407" : {"Employee_ID " : "10407" , "Employee_Name" : "Salma Naheed" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"408" : {"Employee_ID " : "10408" , "Employee_Name" : "Roshan Ara" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"409" : {"Employee_ID " : "10409" , "Employee_Name" : "Ihsan Ullah Bhatti S Bhatti" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"410" : {"Employee_ID " : "10410" , "Employee_Name" : "Maryam Aresha " , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"411" : {"Employee_ID " : "10411" , "Employee_Name" : "Aala Abid Hafiz Abid Elahi" , "Wing_1" : "Boys Wing Afternoon" , "Wing_2" : "Boys Wing Afternoon"} ,
"412" : {"Employee_ID " : "10412" , "Employee_Name" : "Sania Awais Muhammad Awais" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"413" : {"Employee_ID " : "10413" , "Employee_Name" : "Saima Iftikhar M Iftikhar Younes" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"414" : {"Employee_ID " : "10414" , "Employee_Name" : "Nazish Faiz Fiaz Ahmed" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"415" : {"Employee_ID " : "10415" , "Employee_Name" : "Saeda Basher" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"416" : {"Employee_ID " : "10416" , "Employee_Name" : "Asma Anees Ur Rehman" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"417" : {"Employee_ID " : "10417" , "Employee_Name" : "Farah Jamal Khan" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"418" : {"Employee_ID " : "10418" , "Employee_Name" : "Sumbul Hayat" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"419" : {"Employee_ID " : "10419" , "Employee_Name" : "Hadia Bilal Bilal Hassan" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"420" : {"Employee_ID " : "10420" , "Employee_Name" : "Mehwish Zahid" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"421" : {"Employee_ID " : "10421" , "Employee_Name" : "Tayyaba Numbreen Zahid Nazir" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Pre-School Wing Morning"} ,
"422" : {"Employee_ID " : "10422" , "Employee_Name" : "Hamna Maqbool Osama Shahadat Ali" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"423" : {"Employee_ID " : "10423" , "Employee_Name" : "Ms. Maryam Fayyaz Malik" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"424" : {"Employee_ID " : "10424" , "Employee_Name" : "Huma Roshan" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"425" : {"Employee_ID " : "10425" , "Employee_Name" : "Saba Hafeez" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"426" : {"Employee_ID " : "10426" , "Employee_Name" : "Hazrat Ali" , "Wing_1" : "Junior Wing After Noon" , "Wing_2" : "Junior Wing After Noon"} ,
"427" : {"Employee_ID " : "10427" , "Employee_Name" : "Rabia Khalid" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"428" : {"Employee_ID " : "10428" , "Employee_Name" : "Sehrish Iqbal" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"429" : {"Employee_ID " : "10429" , "Employee_Name" : "Asma Muhammad Rizwan" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"430" : {"Employee_ID " : "10430" , "Employee_Name" : "Arooj Asif" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"431" : {"Employee_ID " : "10431" , "Employee_Name" : "Noshaba Hasham" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"432" : {"Employee_ID " : "10432" , "Employee_Name" : "Nadia Hameed" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"433" : {"Employee_ID " : "10433" , "Employee_Name" : "Sara Menhas Al Sayeda" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"434" : {"Employee_ID " : "10434" , "Employee_Name" : "Dr. Shajya Fahad" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"435" : {"Employee_ID " : "10435" , "Employee_Name" : "Aneeba Masood" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"436" : {"Employee_ID " : "10436" , "Employee_Name" : "Hina Saeed Qureshi" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"437" : {"Employee_ID " : "10437" , "Employee_Name" : "Farheen Israr" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"438" : {"Employee_ID " : "10438" , "Employee_Name" : "Dr. Najia Shahid" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"439" : {"Employee_ID " : "10439" , "Employee_Name" : "Rehhab Bari" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"440" : {"Employee_ID " : "10440" , "Employee_Name" : "Abdurraheem Iqbal" , "Wing_1" : "Boys Wing Afternoon" , "Wing_2" : "Boys Wing Afternoon"} ,
"441" : {"Employee_ID " : "10441" , "Employee_Name" : "Sabina Maqbool Ahmed" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"442" : {"Employee_ID " : "10442" , "Employee_Name" : "Zarmina Memon" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"443" : {"Employee_ID " : "10443" , "Employee_Name" : "Mariyam Saeed" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"444" : {"Employee_ID " : "10444" , "Employee_Name" : "Sahrish Suleman" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"445" : {"Employee_ID " : "10445" , "Employee_Name" : "Anum Adnan" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"446" : {"Employee_ID " : "10446" , "Employee_Name" : "Qundeel Aymen" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"447" : {"Employee_ID " : "10447" , "Employee_Name" : "Sunia Malik" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"448" : {"Employee_ID " : "10449" , "Employee_Name" : "Saira Begum" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"449" : {"Employee_ID " : "10450" , "Employee_Name" : "Samina Shah" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"450" : {"Employee_ID " : "10451" , "Employee_Name" : "Dr. Nawal Sheraz" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"451" : {"Employee_ID " : "10452" , "Employee_Name" : "Zunaiza Arshad" , "Wing_1" : "Pre-School Wing Evening" , "Wing_2" : "Pre-School Wing Evening"} ,
"452" : {"Employee_ID " : "10453" , "Employee_Name" : "Dr. Ayesha Ejaz" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"453" : {"Employee_ID " : "10454" , "Employee_Name" : "Hooria Babar" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"454" : {"Employee_ID " : "10455" , "Employee_Name" : "Osama Javed" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"455" : {"Employee_ID " : "10456" , "Employee_Name" : "Hadiqa Asim" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"456" : {"Employee_ID " : "10457" , "Employee_Name" : "Ameena Qayyum" , "Wing_1" : "Pre-School Wing Morning" , "Wing_2" : "Junior Wing After Noon"} ,
"457" : {"Employee_ID " : "10458" , "Employee_Name" : "Ayesha Zohaib" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"458" : {"Employee_ID " : "10459" , "Employee_Name" : "Misbah Wajid" , "Wing_1" : "Boys Wing Afternoon" , "Wing_2" : "Boys Wing Afternoon"} ,
"459" : {"Employee_ID " : "10460" , "Employee_Name" : "Asma Iqbal" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"460" : {"Employee_ID " : "10461" , "Employee_Name" : "Nadia Arooj Rafi" , "Wing_1" : "Admin Offic Wing" , "Wing_2" : "Admin Offic Wing"} ,
"461" : {"Employee_ID " : "10462" , "Employee_Name" : "Marwa Waheed" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"462" : {"Employee_ID " : "10463" , "Employee_Name" : "Ifra Khalid" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"463" : {"Employee_ID " : "10464" , "Employee_Name" : "Sabeen Mahboob" , "Wing_1" : "Junior Wing Morning" , "Wing_2" : "Junior Wing Morning"} ,
"464" : {"Employee_ID " : "10465" , "Employee_Name" : "Radia Aziz" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"465" : {"Employee_ID " : "10466" , "Employee_Name" : "Nighat Shaheen" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"466" : {"Employee_ID " : "10467" , "Employee_Name" : "Sobia Shaheen" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"467" : {"Employee_ID " : "10468" , "Employee_Name" : "Javeeria Zeeshan" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"468" : {"Employee_ID " : "10469" , "Employee_Name" : "Asma Gulshan" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"469" : {"Employee_ID " : "10470" , "Employee_Name" : "Dr. Sana Khurram Sheikh" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"470" : {"Employee_ID " : "10471" , "Employee_Name" : "Maimoona Sarwar" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"471" : {"Employee_ID " : "10472" , "Employee_Name" : "Fouzia Noor" , "Wing_1" : "Junior Wing After Noon" , "Wing_2" : "Junior Wing After Noon"} ,
"472" : {"Employee_ID " : "10473" , "Employee_Name" : "Afshan Hammad" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"473" : {"Employee_ID " : "10474" , "Employee_Name" : "Saliha Sarmad" , "Wing_1" : "Boys Wing Afternoon" , "Wing_2" : "Boys Wing Afternoon"} ,
"474" : {"Employee_ID " : "10475" , "Employee_Name" : "Amna Zeeshan" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"475" : {"Employee_ID " : "10476" , "Employee_Name" : "Arooj Manawar" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Boys Wing Afternoon"} ,
"476" : {"Employee_ID " : "10477" , "Employee_Name" : "Anam Javed" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"477" : {"Employee_ID " : "10478" , "Employee_Name" : "Anam Fatima" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"478" : {"Employee_ID " : "10479" , "Employee_Name" : "Iqbal-e-Jahan" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"479" : {"Employee_ID " : "10480" , "Employee_Name" : "Nimra Zai" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Unknown Wing"} ,
"480" : {"Employee_ID " : "10491" , "Employee_Name" : "Syeda Iqra Umair" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"481" : {"Employee_ID " : "10492" , "Employee_Name" : "Sara Nisar" , "Wing_1" : "Boys Wing Afternoon" , "Wing_2" : "Boys Wing Afternoon"} ,
"482" : {"Employee_ID " : "10494" , "Employee_Name" : "Jalwa Shaheen" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Unknown Wing"} ,
"483" : {"Employee_ID " : "10497" , "Employee_Name" : "Rabia Amjad" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Unknown Wing"} ,
"484" : {"Employee_ID " : "10499" , "Employee_Name" : "Mst Munni" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"485" : {"Employee_ID " : "10500" , "Employee_Name" : "Yousafain Qazi" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"486" : {"Employee_ID " : "10501" , "Employee_Name" : "Muhammad Ijaz Salik" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"487" : {"Employee_ID " : "10502" , "Employee_Name" : "Alishbah Akram" , "Wing_1" : "Boys Wing Afternoon" , "Wing_2" : "Boys Wing Afternoon"} ,
"488" : {"Employee_ID " : "10503" , "Employee_Name" : "Asma Anwar" , "Wing_1" : "Boys Wing Afternoon" , "Wing_2" : "Unknown Wing"} ,
"489" : {"Employee_ID " : "10504" , "Employee_Name" : "Humaira Ikhlaq" , "Wing_1" : "Boys Wing Afternoon" , "Wing_2" : "Boys Wing Afternoon"} ,
"490" : {"Employee_ID " : "10505" , "Employee_Name" : "Huda Waseem" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Unknown Wing"} ,
"491" : {"Employee_ID " : "10506" , "Employee_Name" : "Aqsa Waseem" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"492" : {"Employee_ID " : "10507" , "Employee_Name" : "Hafiza Zobia Sardar" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Unknown Wing"} ,
"493" : {"Employee_ID " : "10508" , "Employee_Name" : "Khadija Zahid" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"494" : {"Employee_ID " : "10509" , "Employee_Name" : "Momina Abdur Rehman" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Unknown Wing"} ,
"495" : {"Employee_ID " : "10510" , "Employee_Name" : "Ruby Karim" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"496" : {"Employee_ID " : "10511" , "Employee_Name" : "Summaiya Hafiz" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Unknown Wing"} ,
"497" : {"Employee_ID " : "10513" , "Employee_Name" : "Wajiha Faisal" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"498" : {"Employee_ID " : "10516" , "Employee_Name" : "Anam Tariq" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"499" : {"Employee_ID " : "10529" , "Employee_Name" : "Naila Shafique" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"500" : {"Employee_ID " : "10530" , "Employee_Name" : "Sania Hussain" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"501" : {"Employee_ID " : "10531" , "Employee_Name" : "Memoona kabir" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"502" : {"Employee_ID " : "10534" , "Employee_Name" : "Faiqa Umbrine Ubaid" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"503" : {"Employee_ID " : "10535" , "Employee_Name" : "kiran Kashif" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Unknown Wing"} ,
"504" : {"Employee_ID " : "10536" , "Employee_Name" : "Sumra Manzoor" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"505" : {"Employee_ID " : "10537" , "Employee_Name" : "Muhammad Kalim khan Rana" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"506" : {"Employee_ID " : "10539" , "Employee_Name" : "Saima Jahangir" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"507" : {"Employee_ID " : "10540" , "Employee_Name" : "Samreen Naz" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"508" : {"Employee_ID " : "10542" , "Employee_Name" : "sabina Malik" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"509" : {"Employee_ID " : "10549" , "Employee_Name" : "Samina Luqman" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"510" : {"Employee_ID " : "10552" , "Employee_Name" : "Rafaqat Ali" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"511" : {"Employee_ID " : "10554" , "Employee_Name" : "Bushra Hussain Irshad Hussain" , "Wing_1" : "Boys Wing Afternoon" , "Wing_2" : "Boys Wing Afternoon"} ,
"512" : {"Employee_ID " : "10563" , "Employee_Name" : "Hira Yaseen" , "Wing_1" : "Boys Wing Afternoon" , "Wing_2" : "Unknown Wing"} ,
"513" : {"Employee_ID " : "10579" , "Employee_Name" : "kanwal Shuja" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Unknown Wing"} ,
"514" : {"Employee_ID " : "10585" , "Employee_Name" : "Muhammad dawood Latif" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"515" : {"Employee_ID " : "10586" , "Employee_Name" : "Sana Bashir" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"516" : {"Employee_ID " : "10587" , "Employee_Name" : "Ayesha Usman" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Unknown Wing"} ,
"517" : {"Employee_ID " : "10589" , "Employee_Name" : "Dr. Sana Wahab" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Unknown Wing"} ,
"518" : {"Employee_ID " : "10590" , "Employee_Name" : "Syeda Masooma" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"519" : {"Employee_ID " : "10602" , "Employee_Name" : "Roohi khanum" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"520" : {"Employee_ID " : "10610" , "Employee_Name" : "Maida Ilyas" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"521" : {"Employee_ID " : "10611" , "Employee_Name" : "Osama Usman" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"522" : {"Employee_ID " : "10612" , "Employee_Name" : "Tariq Afzal" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"523" : {"Employee_ID " : "10615" , "Employee_Name" : "Shahida Perveen" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"524" : {"Employee_ID " : "10616" , "Employee_Name" : "Sobia Tabssum" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"525" : {"Employee_ID " : "10623" , "Employee_Name" : "Muhammad Farooq Shah" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"526" : {"Employee_ID " : "10626" , "Employee_Name" : "Asma Razzaq" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"527" : {"Employee_ID " : "10627" , "Employee_Name" : "Faryal Munir" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"528" : {"Employee_ID " : "10629" , "Employee_Name" : "Tasneem Rani" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"529" : {"Employee_ID " : "10638" , "Employee_Name" : "Sania Zehra" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Unknown Wing"} ,
"530" : {"Employee_ID " : "10644" , "Employee_Name" : "Ruqia Adnan" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"531" : {"Employee_ID " : "10657" , "Employee_Name" : "Azmat Hayat Zafar" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"532" : {"Employee_ID " : "10658" , "Employee_Name" : "Akhtar Iqbal Abad" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"533" : {"Employee_ID " : "10659" , "Employee_Name" : "Zohaib Ahmed Ali" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"534" : {"Employee_ID " : "10664" , "Employee_Name" : "Naila Kausor" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"535" : {"Employee_ID " : "10666" , "Employee_Name" : "Rizwan Alvi" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Boys Wing Afternoon"} ,
"536" : {"Employee_ID " : "10670" , "Employee_Name" : "Asma Usman" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"537" : {"Employee_ID " : "10671" , "Employee_Name" : "Anwar Ul Haq" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"538" : {"Employee_ID " : "10673" , "Employee_Name" : "Rabia Irfan" , "Wing_1" : "Unknown Wing" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"539" : {"Employee_ID " : "10674" , "Employee_Name" : "Summaiya Zia Uddin" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"540" : {"Employee_ID " : "10675" , "Employee_Name" : "Madiha Omer" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Unknown Wing"} ,
"541" : {"Employee_ID " : "10678" , "Employee_Name" : "Azhar Udin" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Unknown Wing"} ,
"542" : {"Employee_ID " : "10681" , "Employee_Name" : "Junaid Ul Haq" , "Wing_1" : "Boys Wing Morning" , "Wing_2" : "Boys Wing Afternoon"} ,
"543" : {"Employee_ID " : "10684" , "Employee_Name" : "Sarah Adnan" , "Wing_1" : "Senior Girls Wing Afternoon" , "Wing_2" : "Senior Girls Wing Afternoon"} ,
"544" : {"Employee_ID " : "10687" , "Employee_Name" : "Toshiba Latif" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"545" : {"Employee_ID " : "10704" , "Employee_Name" : "Usama Bin Faisal" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} ,
"546" : {"Employee_ID " : "10705" , "Employee_Name" : "Husna Aziz" , "Wing_1" : "Senior Girls Wing Morning" , "Wing_2" : "Senior Girls Wing Morning"} 
};

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedUser, setSelectedUser] = useState('Admin Wing');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(null);

  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);

  // Filters
  const [filterType, setFilterType] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedStatusText, setSelectedStatusText] = useState('all');
  const [selectedPresence, setSelectedPresence] = useState('all');
  const [selectedPunchType, setSelectedPunchType] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selectedWing, setSelectedWing] = useState('all');

  // Derived
  // const [locations, setLocations] = useState([]);
  // const [statusTexts, setStatusTexts] = useState([]);
  // const [punchTypes, setPunchTypes] = useState([]);
  const [uniqueWings, setUniqueWings] = useState([]);

  const [sortBy, setSortBy] = useState('');
  const [sortDir, setSortDir] = useState('asc');
  const [summary, setSummary] = useState({ total: 0, absent: 0, late: 0, present: 0 });

  // Create employee map from JSON (Employee_ID to wings)
  const employeeMap = {};
  Object.values(employeeData).forEach(emp => {
    const id = emp['Employee_ID '].trim(); // Trim space in key
    employeeMap[id] = {
      Wing_1: emp['Wing_1'],
      Wing_2: emp['Wing_2'],
    };
  });

  useEffect(() => {
    if (isLoggedIn) {
      fetchData();
    }
  }, [isLoggedIn]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setProgress(0);

      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) return prev;
          return prev + Math.random() * 15;
        });
      }, 800);

      const response = await axios.get('http://10.0.0.155:5000/report');
      clearInterval(interval);
      setProgress(100);

      // Enhance data with wings
      console.log(JSON.stringify(response.data));
      
      const enhancedData = response.data.data.map(row => ({
        ...row,
        Wing1: employeeMap[row['User ID']]?.Wing_1 || 'Unknown Wing',
        Wing2: employeeMap[row['User ID']]?.Wing_2 || 'Unknown Wing',
      }));

      setData(enhancedData);

      // Extract unique values
      // const uniqueLocs = ['all', ...new Set(enhancedData.map(row => row.Location).filter(Boolean))];
      // const uniqueStatus = ['all', ...new Set(enhancedData.map(row => row['Status Text']).filter(Boolean))];
      // const uniquePunch = ['all', ...new Set(enhancedData.map(row => row['Punch Type']).filter(Boolean))];
      const wings = new Set(enhancedData.flatMap(row => [row.Wing1, row.Wing2]).filter(Boolean));
      const uniqueWingsList = ['all', ...wings];

      // setLocations(uniqueLocs);
      // setStatusTexts(uniqueStatus);
      // setPunchTypes(uniquePunch);
      setUniqueWings(uniqueWingsList);

      setTimeout(() => setLoading(false), 300);
    } catch (err) {
      setError(err.message || 'Failed to fetch data');
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isLoggedIn && !loading) {
      applyFilters();
    }
  }, [data, filterType, search, selectedLocation, selectedStatusText, selectedPresence, selectedPunchType, dateFrom, dateTo, selectedWing, sortBy, sortDir, loading, isLoggedIn]);

  // const applyFilters = () => {
  //   if (!data.length) {
  //     setFilteredData([]);
  //     return;
  //   }

  //   // Compute absent and late
  //   const absentUsers = new Set(data.filter(row => row.Presence === 'Absent').map(row => row['User ID']));
  //   const userPunches = {};
  //   data.forEach(row => {
  //     if (row.Presence === 'Absent') return;
  //     const uid = row['User ID'];
  //     if (!userPunches[uid]) {
  //       userPunches[uid] = { location: row.Location, name: row['Employee Name'], punches: [] };
  //     }
  //     userPunches[uid].punches.push({ ...row, Timestamp: new Date(row.Timestamp) });
  //   });

  //   const lateUsers = new Set();
  //   for (const uid in userPunches) {
  //     const sorted = userPunches[uid].punches.sort((a, b) => a.Timestamp - b.Timestamp);
  //     const firstIn = sorted.find(p => p['Status Text'] === 'Check In');
  //     if (firstIn && firstIn.Time > '09:00:00') {
  //       lateUsers.add(uid);
  //     }
  //   }

  //   const totalUnique = new Set(data.map(row => row['User ID'])).size;
  //   setSummary({
  //     total: totalUnique,
  //     absent: absentUsers.size,
  //     late: lateUsers.size,
  //     present: totalUnique - absentUsers.size
  //   });

  //   let filtered = data.filter(row => {
  //     // Main filter type
  //     if (filterType === 'absent' && row.Presence !== 'Absent') return false;
  //     if (filterType === 'late' && !lateUsers.has(row['User ID'])) return false;

  //     // Wing filter
  //     if (selectedWing !== 'all' && row.Wing1 !== selectedWing && row.Wing2 !== selectedWing) return false;

  //     // Other filters
  //     if (selectedLocation !== 'all' && row.Location !== selectedLocation) return false;
  //     if (selectedStatusText !== 'all' && row['Status Text'] !== selectedStatusText) return false;
  //     if (selectedPresence !== 'all' && row.Presence !== selectedPresence) return false;
  //     if (selectedPunchType !== 'all' && row['Punch Type'] !== selectedPunchType) return false;

  //     // Date range
  //     if (dateFrom && row.Date < dateFrom) return false;
  //     if (dateTo && row.Date > dateTo) return false;

  //     // Search
  //     if (search) {
  //       const lower = search.toLowerCase();
  //       if (!(
  //         (row['Employee Name'] || '').toLowerCase().includes(lower) ||
  //         (row.Location || '').toLowerCase().includes(lower) ||
  //         (row['User ID'] || '').toString().includes(lower) ||
  //         (row.Wing1 || '').toLowerCase().includes(lower) ||
  //         (row.Wing2 || '').toLowerCase().includes(lower)
  //       )) return false;
  //     }

  //     return true;
  //   });

  //   // Sorting
  //   if (sortBy) {
  //     filtered = [...filtered].sort((a, b) => {
  //       let valA = a[sortBy] ?? '';
  //       let valB = b[sortBy] ?? '';

  //       if (sortBy === 'Date') {
  //         valA = new Date(valA || '1970-01-01');
  //         valB = new Date(valB || '1970-01-01');
  //       } else if (sortBy === 'Time') {
  //         valA = parseTime(valA);
  //         valB = parseTime(valB);
  //       } else if (sortBy === 'User ID') {
  //         valA = Number(valA) || 0;
  //         valB = Number(valB) || 0;
  //       } else {
  //         valA = valA.toString().toLowerCase();
  //         valB = valB.toString().toLowerCase();
  //       }

  //       if (valA < valB) return sortDir === 'asc' ? -1 : 1;
  //       if (valA > valB) return sortDir === 'asc' ? 1 : -1;
  //       return 0;
  //     });
  //   }

  //   setFilteredData(filtered);
  // };

  const applyFilters = () => {
  if (!data.length) {
    setFilteredData([]);
    setSummary({ total: 0, absent: 0, late: 0, present: 0 });
    return;
  }

  // First: Apply all filters to get filteredData
  let filtered = data.filter(row => {
    // Main filter type
    if (filterType === 'absent' && row.Presence !== 'Absent') return false;
    if (filterType === 'late') {
      // We'll handle late separately below
    }

    // Wing filter
    if (selectedWing !== 'all' && row.Wing1 !== selectedWing && row.Wing2 !== selectedWing) return false;

    // Other filters
    if (selectedLocation !== 'all' && row.Location !== selectedLocation) return false;
    if (selectedStatusText !== 'all' && row['Status Text'] !== selectedStatusText) return false;
    if (selectedPresence !== 'all' && row.Presence !== selectedPresence) return false;
    if (selectedPunchType !== 'all' && row['Punch Type'] !== selectedPunchType) return false;

    // Date range
    if (dateFrom && row.Date < dateFrom) return false;
    if (dateTo && row.Date > dateTo) return false;

    // Search
    if (search) {
      const lower = search.toLowerCase();
      if (!(
        (row['Employee Name'] || '').toLowerCase().includes(lower) ||
        (row.Location || '').toLowerCase().includes(lower) ||
        (row['User ID'] || '').toString().includes(lower) ||
        (row.Wing1 || '').toLowerCase().includes(lower) ||
        (row.Wing2 || '').toLowerCase().includes(lower)
      )) return false;
    }

    return true;
  });

  // Now calculate late users based on filtered data only
  const userPunches = {};
  const filteredUserIds = new Set();

  filtered.forEach(row => {
    filteredUserIds.add(row['User ID']);

    if (row.Presence === 'Absent') return;

    const uid = row['User ID'];
    if (!userPunches[uid]) {
      userPunches[uid] = { punches: [] };
    }
    userPunches[uid].punches.push({
      ...row,
      Timestamp: new Date(row.Timestamp || row.Date + 'T' + row.Time)
    });
  });

  const lateUsers = new Set();
  for (const uid in userPunches) {
    const sorted = userPunches[uid].punches.sort((a, b) => a.Timestamp - b.Timestamp);
    const firstIn = sorted.find(p => p['Status Text'] === 'Check In');
    if (firstIn && firstIn.Time > '09:00:00') {
      lateUsers.add(uid);
    }
  }

  // Handle special filterType: late
  if (filterType === 'late') {
    filtered = filtered.filter(row => lateUsers.has(row['User ID']));
  }

  // Sorting
  if (sortBy) {
    filtered = [...filtered].sort((a, b) => {
      let valA = a[sortBy] ?? '';
      let valB = b[sortBy] ?? '';

      if (sortBy === 'Date') {
        valA = new Date(valA || '1970-01-01');
        valB = new Date(valB || '1970-01-01');
      } else if (sortBy === 'Time') {
        valA = parseTime(valA);
        valB = parseTime(valB);
      } else if (sortBy === 'User ID') {
        valA = Number(valA) || 0;
        valB = Number(valB) || 0;
      } else {
        valA = valA.toString().toLowerCase();
        valB = valB.toString().toLowerCase();
      }

      if (valA < valB) return sortDir === 'asc' ? -1 : 1;
      if (valA > valB) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
  }

  // Calculate summary based on currently filtered unique employees
  const uniqueFilteredUsers = filteredUserIds.size;
  const absentInView = [...filteredUserIds].filter(uid => 
    filtered.some(row => row['User ID'] === uid && row.Presence === 'Absent')
  ).length;

  const presentInView = uniqueFilteredUsers - absentInView;
  const lateInView = [...lateUsers].filter(uid => filteredUserIds.has(uid)).length;

  setSummary({
    total: uniqueFilteredUsers,
    present: presentInView,
    absent: absentInView,
    late: lateInView
  });

  setFilteredData(filtered);
};


  const parseTime = (timeStr) => {
    if (!timeStr) return 0;
    const [h, m, s = 0] = timeStr.split(':').map(Number);
    return h * 3600 + m * 60 + s;
  };

  const handleSort = (col) => {
    if (sortBy === col) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(col);
      setSortDir('asc');
    }
  };

  const handleLogin = () => {
    if (users[selectedUser] === password) {
      setIsLoggedIn(true);
      setLoginError(null);
    } else {
      setLoginError('Invalid username or password');
    }
  };

  const getSortIcon = (col) => {
    if (sortBy !== col) return '↕';
    return sortDir === 'asc' ? '↑' : '↓';
  };

  const exportToExcel = () => {
    const exportData = filteredData.map(row => ({
      Location: row.Location || '-',
      'User ID': row['User ID'],
      'Employee Name': row['Employee Name'] || '-',
      Date: row.Date || '-',
      Time: row.Time || '-',
      'Status Text': row['Status Text'] || '-',
      Presence: row.Presence || '-',
      Status: row.Status || '-',
      'Punch Type': row['Punch Type'] || '-',
      'Wing 1': row.Wing1 || '-',
      'Wing 2': row.Wing2 || '-',
    }));

    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Attendance');
    XLSX.writeFile(wb, 'attendance_report.xlsx');
  };

  if (!isLoggedIn) {
    return (
      <div className="login-container">
        <div className="login-card">
          <h2>Attendance System</h2>
          <p>Welcome back! Please log in.</p>
          <div className="input-group">
            <label>Username</label>
            <select value={selectedUser} onChange={e => setSelectedUser(e.target.value)}>
              {Object.keys(users).map(user => <option key={user} value={user}>{user}</option>)}
            </select>
          </div>
          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && handleLogin()}
            />
          </div>
          {loginError && <p className="error">{loginError}</p>}
          <button onClick={handleLogin} className="login-btn">Login</button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-card">
          <h2>Loading Attendance Report</h2>
          <p>This may take 3-4 minutes to retrieve all data...</p>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <p>{Math.round(progress)}% complete</p>
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (error) return <div className="error-full">Error: {error}</div>;

  return (
    <div className="app-container">
      <header className="header">
        <h1>Daily Attendance Report</h1>
        <p>Welcome, <strong>{selectedUser}</strong> | <button onClick={fetchData} className="refresh-btn">Refresh Data ↻</button> | <button onClick={exportToExcel} className="export-btn">Export to Excel ↓</button></p>
      </header>

      {/* Summary Cards */}
      {/* <div className="summary-grid">
        <div className="summary-card total">
          <h3>Total Employees</h3>
          <p className="number">{summary.total}</p>
        </div>
        <div className="summary-card present">
          <h3>Present</h3>
          <p className="number">{summary.present}</p>
        </div>
        <div className="summary-card absent">
          <h3>Absentees</h3>
          <p className="number">{summary.absent}</p>
        </div>
        
      </div> */}

      {/* Filters */}
      <div className="filters-section">
        <div className="filter-row">
          {/* <select value={filterType} onChange={e => setFilterType(e.target.value)} className="filter-select">
            <option value="all">All Records</option>
            <option value="absent">Absentees Only</option>
            
          </select> */}

          {/* <select value={selectedLocation} onChange={e => setSelectedLocation(e.target.value)} className="filter-select">
            {locations.map(loc => <option key={loc} value={loc}>{loc === 'all' ? 'All Locations' : loc}</option>)}
          </select>

          <select value={selectedStatusText} onChange={e => setSelectedStatusText(e.target.value)} className="filter-select">
            {statusTexts.map(st => <option key={st} value={st}>{st === 'all' ? 'All Status' : st}</option>)}
          </select> */}

          <select value={selectedPresence} onChange={e => setSelectedPresence(e.target.value)} className="filter-select">
            <option value="all">All Presence</option>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </select>
       
          {/* <select value={selectedPunchType} onChange={e => setSelectedPunchType(e.target.value)} className="filter-select">
            {punchTypes.map(pt => <option key={pt} value={pt}>{pt === 'all' ? 'All Punch Types' : pt}</option>)}
          </select> */}

          <select value={selectedWing} onChange={e => setSelectedWing(e.target.value)} className="filter-select">
            {uniqueWings.map(w => <option key={w} value={w}>{w === 'all' ? 'All Wings' : w}</option>)}
          </select>

          {/* <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} className="date-input" />
          <span style={{ padding: '0 10px', alignSelf: 'center' }}>to</span>
          <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} className="date-input" /> */}

          <div className="search-container">
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by name, ID, location, or wing..."
              className="search-input"
            />
            {search && (
              <button onClick={() => setSearch('')} className="clear-search">✕</button>
            )}
            <span className="search-icon">🔍</span>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="table-container">
        <table className="attendance-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('User ID')} className="sortable">User ID {getSortIcon('User ID')}</th>
              <th onClick={() => handleSort('Employee Name')} className="sortable">Employee Name {getSortIcon('Employee Name')}</th>
              <th onClick={() => handleSort('Date')} className="sortable">Date {getSortIcon('Date')}</th>
              <th onClick={() => handleSort('Time')} className="sortable">Time {getSortIcon('Time')}</th>
              <th onClick={() => handleSort('Presence')} className="sortable">Presence {getSortIcon('Presence')}</th>
              <th onClick={() => handleSort('Status Text')} className="sortable">Status {getSortIcon('Status Text')}</th>
              <th onClick={() => handleSort('Location')} className="sortable">Location {getSortIcon('Location')}</th>
  
            </tr>
          </thead>
          <tbody>
            {filteredData.map((row, i) => (
              <tr key={i} className="table-row">
                <td>{row['User ID']}</td>
                <td>{row['Employee Name'] || '-'}</td>
                <td>{row.Date || '-'}</td>
                <td>{row.Time || '-'}</td>
                <td><span className={`badge ${row.Presence?.toLowerCase()}`}>{row.Presence}</span></td>
                <td>{row['Status Text'] || '-'}</td>
                <td>{row.Location || '-'}</td>
               
              </tr>
            ))}
          </tbody>
        </table>
        {filteredData.length === 0 && (
          <div className="no-records">
            <p>No records match the selected filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}




export default App;