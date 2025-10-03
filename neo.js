 var  user = {};

  function register() {
    try {
      var nameInput = document.getElementById("name").value;
      var emailInput = document.getElementById("email").value;
      var ageInput = document.getElementById("age").value;

      if (nameInput === "" || emailInput === "" || ageInput === "") {
        throw "All fields are required!";
      }

      var ageNumber = Number(ageInput);
      if (isNaN(ageNumber)) {
        throw "Age must be a number!";
      }
      if (ageNumber < 12) {
        throw "Age must be 12 or above!";
      }

      user.name = nameInput;
      user.email = emailInput;
      user.age = ageNumber;

      document.getElementById("registration").style.display = "none";
      document.getElementById("quiz").style.display = "block";
      document.getElementById("regError").innerText = "";

    } catch (errorMessage) {
      document.getElementById("regError").innerText = errorMessage;
    }
  }

  function Quiz() {
    var score = 0;

    if (document.getElementById("q1b").checked) {
       score = score + 1; 
      }
    if (document.getElementById("q2a").checked) { 
      score = score + 1; 
    }
    if (document.getElementById("q3a").checked) { 
      score = score + 1; 
    }

    var totalQuestions = 3;
    var percentage = (score / totalQuestions) * 100;

    var grade = "";
    if (percentage >= 80) {
      grade = "A";
    } else if (percentage >= 60) {
      grade = "B";
    } else if (percentage >= 40) {
      grade = "C";
    } else {
      grade = "D";
    }

    var timestamp = new Date().toLocaleString();

    var result = {
      user: user,
      totalMarks: score,
      percentage: percentage,
      grade: grade,
      timestamp: timestamp
    };

    document.getElementById("quiz").style.display = "none";
    document.getElementById("result").style.display = "block";

    var resultBox = "Name: " + user.name + "<br>" +
                    "Score: " + score + "/" + totalQuestions + "<br>" +
                    "Percentage: " + percentage + "%<br>" +
                    "Grade: " + grade + "<br>" +
                    "Time: " + timestamp;

    document.getElementById("resultBox").innerHTML = resultBox;
    document.getElementById("jsonData").innerText = JSON.stringify(result,null,2);
  }
