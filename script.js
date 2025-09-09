
function message(){

let Totalchemistry = Number (document.getElementById("tcem").value);

let Obtainedchemistry = Number(document.getElementById("ocem").value);

let Totalbioloogy = Number (document.getElementById("tbio").value);

let Obtainedbiology = Number(document.getElementById("obio").value);

let Totalphysics = Number (document.getElementById("tphy").value);

let Obtainedphysics = Number(document.getElementById("ophy").value);

let Totalenglish = Number (document.getElementById("teng").value);

let Obtainedenglish = Number(document.getElementById("oeng").value);


let Totalurdu = Number (document.getElementById("turdu").value);

let Obtainedurdu = Number(document.getElementById("ourdu").value);


let Totalmath = Number (document.getElementById("tmath").value);

let Obtainedmath = Number(document.getElementById("omath").value);



let totalmarks = Totalchemistry + Totalbioloogy + Totalphysics + Totalenglish + Totalurdu + Totalmath;

let obtainedmarks = Obtainedchemistry + Obtainedbiology + Obtainedphysics + Obtainedenglish + Obtainedurdu + Obtainedmath;


let percentage = (obtainedmarks / totalmarks) * 100;
    let grade = "";
    if (percentage >= 80) {
        grade = "A+";
    } else if (percentage >= 70) {
        grade = "A";
    } else if (percentage >= 60) {
        grade = "B";
    } else if (percentage >= 50) {
        grade = "C";
    } else {
        grade = "Fail";
    }

 alert(
        "Total Marks: " + totalmarks +
        "\nObtained Marks: " + obtainedmarks +
        "\nPercentage: " + percentage.toFixed(2) + "%" +
        "\nGrade: " + grade
    );

}