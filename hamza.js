PDF25Answers="TO PDF 30 Answers"
var number = parseFloat(prompt("Enter a positive number:"));
document.writeln("number: " + number + "<br>");
document.writeln("round off value: " + Math.round(number) + "<br>");
document.writeln("floor value: " + Math.floor(number) + "<br>");
document.writeln("ceil value: " + Math.ceil(number) + "<br>");

var number = parseFloat(prompt("Enter a negative floating point number:"));
document.writeln("number: " + number + "<br>");
document.writeln("round off value: " + Math.round(number) + "<br>");
document.writeln("floor value: " + Math.floor(number) + "<br>");
document.writeln("ceil value: " + Math.ceil(number) + "<br>");

var number = parseFloat(prompt("Enter a number:"));
var absoluteValue = Math.abs(number);
document.writeln("The absolute value of " + number + " is " + absoluteValue);

var diceValue = Math.floor(Math.random() * 6) + 1;
document.writeln("Random dice value: " + diceValue);

var  coin = Math.floor(Math.random() * 2);
var coin = Math.floor(Math.random() * 2);
var coin = Math.floor(Math.random() * 2) + 1;
document.writeln (coin + "<br>");

var  input = prompt("Enter your weight in kilograms:");
var weight = parseFloat(input);
getElementById("result")   = input
"The weight of user is " + weight + " kilograms";

var randomNumber = Math.floor(Math.random() * 10)  + userGuess === prompt("Enter a number between 1 and 10");
if (parseInt(userGuess) === randomNumber) {
    alert("Congratulations! You guessed it right.");
    } else {
    alert("Try again!");

    PDF31ANSWER="TO PDF 34"
    }

    var now = new Date();
    document.getElementById("dateTime")= now;

    var now = new Date();
    var  months = ["January","February","March","April","May","June",
    "July","August","September","October","November","December"];
    alert("Current month: " + months[now.getMonth()]);

    var  now = new Date();
    var  days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
    alert("Today is " + days[now.getDay()]);

    var  now = new Date();
    var  day = now.getDavar 
    if (day === 0 || day === 6) {
        alert("It's Fun day");
    }

    var now = new Date();
    var date = now.getDate();
    if (date < 16) {
        alert("First fifteen days of the month");
    } else {
        alert("Last days of the month");
    }

    var currentDate = new Date();
    var milliseconds = currentDate.getTime();
    var  minutes = milliseconds / (1000 * 60);
    document.write("Current Date: " + currentDate + "<br>");
    document.write("Elapsed milliseconds since January 1, 1970: " + milliseconds + "<br>");
    document.write("Elapsed minutes since January 1, 1970: " + minutes);

    var  now = new Date();
    var  hours = now.getHours();
    if (hours < 12) {
        alert("Its AM");
    } else {
        alert("Its PM");
    }