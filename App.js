
function calculateAge(){

    let userDate = document.getElementById("date").value;

    if(userDate === ""){
        alert("Please select your birth date");
        return;
    }

    let birthDate = new Date(userDate);
    let today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if(days < 0){
        months--;
        days += 30;
    }

    if(months < 0){
        years--;
        months += 12;
    }

    document.getElementById("age").innerHTML = "Years : " + years;
    document.getElementById("month").innerHTML = "Months : " + months;
    document.getElementById("day").innerHTML = "Days : " + days;

}
