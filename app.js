// ______________ Question NO 01 _______________

// var a = 10
// document.writeln("<p>Result:</p>")
// document.writeln("<p>The Value of a is: "+ a++ +"</p>")
// document.writeln("<p>....................................</p>")

// document.writeln("<p>The Value of a++ is: "+ a +"</p>")
// document.writeln("<p>Now the Value of a is: "+ a +"</p><br>")

// document.writeln("<p>The Value of a++ is: "+ a++ +"</p>")
// document.writeln("<p>Now the Value of a is: "+ a +"</p><br>")


// document.writeln("<p>The Value of --a is: "+ --a +"</p>")
// document.writeln("<p>Now the Value of a is: "+ a +"</p><br>")

// document.writeln("<p>The Value of a-- is: "+ a-- +"</p>")
// document.writeln("<p>Now the Value of a is: "+ a +"</p><br>")

// ________________ QUESTION NO 02 _________________

// var a = 2, b = 1; 
// var result = --a - --b + ++b + b--;
// document.writeln("<p>a is: "+a+"</p>")
// document.writeln("<p>b is: "+b+"</p>")
// document.writeln("<p>Result is: "+result+"</p>")

// var a = 2, b = 1; 
// --a; (1)
// --a - --b; (1)
// --a - --b + ++b; (2)
// --a - --b + ++b + b--;(3)

// __________________ QUESTION NO 03 ________________

// var username=prompt("What is Your Name:",)
// document.writeln("<h4>Hello "+username+" welcome to javascript</h4>")

// __________________ QUESTION NO 04 ________________

// var num= prompt("Enter a Number for Multiplication table:",)

// if (num === "" || num === null) {
//     num = 5;}
//     num = Number(num);
//     document.writeln("<h3>Table of " + num + "</h3>");

//     for (let i = 1; i <= 10; i++) {
//         document.writeln(num + " × " + i + " = " + (num * i) + "<br>");}

// __________________ QUESTION NO 05 ________________

// var sub1 = prompt("Enter you Subject1");
// var sub2 = prompt("Enter you Subject2");
// var sub3 = prompt("Enter you Subject3");

// var totmarks = 100;

// var ObtMarksSub1 = Number(prompt("Enter you ObtMarksSub1"));
// var ObtMarksSub2 = Number(prompt("Enter you ObtMarksSub2"));
// var ObtMarksSub3 = Number(prompt("Enter you ObtMarksSub3"));

// var percentageSub1 = (ObtMarksSub1/totmarks)*100;
// var percentageSub2 = (ObtMarksSub2/totmarks)*100;
// var percentageSub3 = (ObtMarksSub3/totmarks)*100;

// var Totalmarks= totmarks*3
// var grandObtTotalMarks= ObtMarksSub1+ObtMarksSub2+ObtMarksSub3;
// var Totalpercentage = (grandObtTotalMarks/Totalmarks)*100;

// document.writeln("<table border='1' cellpadding='10'>")
// document.writeln("<tr><th>Subjects</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentages</th></tr>");

// document.writeln("<tr><td>"+sub1+"</td><td>"+totmarks+"</td><td>"+ObtMarksSub1+"</td><td>"+percentageSub1.toFixed(0)+"%</td></tr>");
// document.writeln("<tr><td>"+sub2+"</td><td>"+totmarks+"</td><td>"+ObtMarksSub2+"</td><td>"+percentageSub2.toFixed(0)+"%</td></tr>");
// document.writeln("<tr><td>"+sub3+"</td><td>"+totmarks+"</td><td>"+ObtMarksSub3+"</td><td>"+percentageSub3.toFixed(0)+"%</td></tr>");
// document.writeln("<tr><th>"+"TOTAL"+"</th><th>"+Totalmarks+"</th><th>"+grandObtTotalMarks+"</th><th>"+Totalpercentage.toFixed(0)+"%</th></tr>");

// document.writeln("</table>");
