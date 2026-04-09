function checkNumber() {
    let num=document.getElementById("numberInput").value;
    let result=document.getElementById("result");

    // if (num==="") {
    //     result.innerHTML="Please enter a number";
    //     return;
    // }

    num=Number(num);

    if (num%2===0) {
        result.innerHTML=num+" is Even";
    } else {
        result.innerHTML=num+ " is Odd";
    }
}