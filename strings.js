let str="apni strings";
let str2='manan';
str.length;
str2.length;
//template literals
let sentence=`this is a template literal`;
console.log(sentence);
//double quote ke andar baar baar string se object/variable me switch karna nahi padta
//example-
let student = {
    name:"manan",
    marks: 89,
};
let output=`marks of ${student.name} is ${student.marks} marks`;
//`` ke andar enclose karte ha template literals ko
//${ iske andar koi bhi key ko call kar sakte ha object ke} 
console.log(output);


//string methods:--
let n='Manan';
//1.
x=n.toUpperCase(); //original stirng ki copy banti ha(jaise yaha 'x'), kabhi original stirng change nahi hoti
console.log(x);
//2.
y=n.toLowerCase();
console.log(y);
//3.
let xyz="   manan  sharma ";
z=xyz.trim();//extra spaces remove kar deta ha. like start and end ke
console.log(z);

//4.
//start and end index pass karna ha to ending index se jsut pehle wali values print ho jayengi. ending value include nahi hogi
let abc='abcdefghi';
let str3='opqrstuv';
s=abc.slice(0,5);
c=abc.concat(str3);
//concat do strings ko jjoin karta ha
//concat me hum str1+str2 se bhi kar sakte ha
console.log(s);
console.log(c);

//5.
//koi bhi value replace karne ke liye
let searchstring='manan sharma';
console.log(searchstring.replace("man","nam"));
//pehli argument me, value which will be replaced, 2nd argument me wo value which will replace

//6.
//returns the value of the index which is passed in argument
let char='!@#$%^&';
console.log(char.charAt(3));


let str5=prompt("enter the username");
let u=str5.length;
let final="@"+str5+u;
alert(final);







