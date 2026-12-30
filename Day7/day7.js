//Problem 1
function fizzBuzz()
{
    for (let i=1;i<=20;i++)
    {
     if(i%3 === 0 && i%5 === 0)
     {
        console.log("FizzBuzz");
     }
     else if(i%3 ===0)
     {
        console.log("Fizz");
     }
     else if(i%5 ==0)
     {
        console.log("Buzz");
     }
     else{
        console.log(i);
     }
    }
}
fizzBuzz();
//Problem 2
function checkEvenodd(n)
{
    if(n % 2 === 0)
    {
        console.log("The given number is even");
    }
    else
    {
        console.log("The given number is odd");
    }
}
checkEvenodd(7);
checkEvenodd(8);
checkEvenodd(1);
checkEvenodd(13);
//Problem 3
function largest(a,b,c)
{
    if(a>=b && a>=c)
    {
        console.log(a," is Largest Number");
    }
    else if(b>=a && b>=c)
    {
        console.log(b,"is Largest Number");
    }
    else{
        console.log(c,"is Largest Number");
    }
}
largest(4,9,2);
//Problem 4

function isPrime(n)
{
    if(n <= 1)
    {
        console.log(false);
        return;
    }
    for(let i = 2; i * i <= n; i++)
    {
        if(n % i === 0)
        {
            console.log(false);
            return;
        }
    }
    console.log(true);
}
isPrime(7);
isPrime(8);
isPrime(1);
isPrime(13);
//Problem 5
function reverseString(str)
{
    let result="";
    for(let i=str.length-1;i>=0;i--)
    {
        result+=str[i];
    }
    console.log("Reversstring:");
    console.log(result);
}
reverseString("Python FullStack Develoment");
//Problem 6
function isPalindrome(word)
{
    let str= word.toLowerCase();
    let reverse="";
    for(let i=str.length-1;i>=0;i--)
    {
        reverse+=str[i];
    }
    console.log(str===reverse);
}
isPalindrome("madam");
//Problem 7
function sumdigits(n)
{
    let sum=0;
    while(n>0)
    {
        let digit=n%10;
        sum+=digit;
        n=(n-(n%10))/10;
    }
    console.log("Sum of Digit=",sum);
}
sumdigits(8976);
//Problem 8
function factorial(n)
{
    let result=1;
    for(let i=1;i<=n;i++)
    {
      result*=i;
    }
    console.log("Factorial:",result);
}
factorial(15);
//Problem 9
function countvowels(str)
{
    let count=0;
    let vowels="aeiou";
    str=str.toLowerCase();
    for(let char of str)
    {
        if(vowels.includes(char))
        {
            count++;
        }
    }
    console.log("vowels:",count);
}
countvowels("Good Evening");
//Problem 10
function table(n)
{
    for(let i=1;i<=20;i++)
        {
            let t=i*n;
            console.log(i,"X",n,"=",t);
    }
    }
table(16);