/**
 * FunctionA gets passed as an argument to another functionB 
 * so that functiona B can execute when functin B is called.
 * 
 */

//m1
function multiply(a:number,b:number) // callback fn
{
    console.log(a*b)
}

function calculate(callback:(a:number,b:number) => void)
{
    callback(5,4);
}

calculate(multiply);

/*
 o/p: 20


*/


//m2
function greet(name:string){
    console.log("Hello "+ name);
}

function Login(callback:(name:string) => void)
{
    greet('Shahzad');
}

Login(greet)

/**
 * Hello Shahzad
 */



//m3
// simple example call 
function displayTotal(x:any)
{
    console.log("total is", x)
}


function sum(a:number, b:number, callback:any)
{
    let res = a+b;

    callback(res);

}

sum(3,5,displayTotal)

//displayTotal invoked => callback:any => callback(res) => dsiplayTotal(x:any)

//m3
function university(x:any)
{
    console.log("University is",x);
}

function student(id:number,name:string,degree:string,university:any) //university of type any is being used as call back fn
{
    console.log("student id is", id)
    console.log("student name is", name)
    console.log("Degree is", degree)

    university("OU"); // invoking university fn as call back and passing value to x
}

student(1, 'shahzad','BE',university)

/*
    1. student fn will get invoked and first 3 parameters will get executed as normal
    2. university argument will get passed to student parameters whihc is of university:any
    3. university:any will be mapped to invoke university(OU) as defined in the student fn bocy
    4. OU param will be fed to university fn and will execute the code within university fn
*/








