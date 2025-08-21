 const quizData = [
      {
        question: "1.What is the capital of Pakistan?",
        options: ["Karachi", "Islamabad", "Lahore", "Quetta"],
        correct: 1
      },
      {
        question: "2.Which color symbolizes danger?",
        options: ["Blue", "Green", "Red", "White"],
        correct: 2
      },
      {
        question: "3.What is 7 * 8?",
        options: ["54", "56", "64", "48"],
        correct: 1
      },
      {
        question: "4.HTML stands for?",
        options: ["HyperText Makeup Language", "HyperText Markup Language", "Home Tool Markup Language", "Hyperlink Mark Language"],
        correct: 1
      },
      {
        question: "5.Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        correct: 1
      }
    ];

    let currentQuestion = 0;
    let score = 0;
    let timeLeft = 10;
    let timerId;

    function loadQuestion() {
      const q = quizData[currentQuestion];
      document.getElementById("question").innerHTML = q.question;

      const optionsDiv = document.getElementById("options");
      optionsDiv.innerHTML = "choose correct option";

      q.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(idx);
        optionsDiv.appendChild(btn);
      });

      document.getElementById("result").innerHTML = "";
      resetTimer();
    }

    function checkAnswer(selectedIndex) {
      const correct = quizData[currentQuestion].correct;
      switch (selectedIndex === correct) {
        case true:
        score++;
        message = '<i class="fa fa-check"></i> correct';
      break;
      case false:
        message= '<i class="fa fa-xmark"></i> Wrong!';
         break;
      }
      document.getElementById("result").innerHTML=message;
      clearInterval(timerId);
    }

    function nextQuestion() {
      clearInterval(timerId);
      currentQuestion++;
      switch(currentQuestion < quizData.length) {
        case true:
        loadQuestion();
        break;
        case false:
        endQuiz();
        break;
      }
    }

    function endQuiz() {
      document.querySelector(".quiz-box").innerHTML = `
        <h2><i class="fa fa-check"></i>Quiz Completed </h2>
        <p style="color: green; font-size: 20px;">Your Score: ${score} / ${quizData.length}</p>
        <p >  Thank you for playing!<br><img src='thanks.png' width='40'> </p>
      `;
    }

    function resetTimer() {
      timeLeft = 10;
      document.getElementById("time").innerHTML= timeLeft;

      clearInterval(timerId);
      timerId = setInterval(() => {
        timeLeft--;
        document.getElementById("time").innerHTML = timeLeft;

        if (timeLeft <= 0) {
          document.getElementById("result").innerHTML = '<i class="fa fa-clock"></i>Times up!';
          clearInterval(timerId);
          setTimeout(nextQuestion, 1000);
        }
      }, 1000);
    }

    // Start quiz
    loadQuestion();