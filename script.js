// Quiz Data
const quizzes = {
  software: [
    {
      question: "What does HTML stand for?",
      answers: [
        "Hyper Text Markup Language",
        "High Transfer Machine Language",
        "Hyper Tool Markup Language",
        "Home Tool Markup Language"
      ],
      correct: 0
    },
    {
      question: "Which language runs in the browser?",
      answers: ["Python","Java","C++","JavaScript"],
      correct: 3
    }
  ],

  tourism: [
    {
      question: "Which country has the Eiffel Tower?",
      answers: ["France","Italy","Spain","Germany"],
      correct: 0
    },
    {
      question: "Which continent is Rwanda located?",
      answers: ["Asia","Europe","Africa","America"],
      correct: 2
    }
  ],

  automobile: [
    {
      question: "Who makes Tesla cars?",
      answers: ["Toyota","Tesla","Ford","BMW"],
      correct: 1
    },
    {
      question: "Which part powers the car?",
      answers: ["Engine","Door","Seat","Mirror"],
      correct: 0
    }
  ],

  general: [
    {
      question: "Which planet is called the Red Planet?",
      answers: ["Earth","Mars","Venus","Jupiter"],
      correct: 1
    },
    {
      question: "How many days in a week?",
      answers: ["5","6","7","8"],
      correct: 2
    }
  ]
}

// Global Variables
let currentQuiz = []
let currentQuestion = 0
let score = 0
let selectedIndex = null
let timer
let timeLeft = 10

// Start Quiz
function startQuiz(category){
  document.getElementById("category-selection").classList.add("hidden")
  document.getElementById("quiz-box").classList.remove("hidden")

  currentQuiz = quizzes[category]
  currentQuestion = 0
  score = 0

  showQuestion()
}

// Show Question
function showQuestion(){
  selectedIndex = null

  let q = currentQuiz[currentQuestion]
  document.getElementById("question").innerText = q.question

  let answersHTML = ""
  q.answers.forEach((answer,index)=>{
    answersHTML += `<button class="answer-btn" onclick="selectAnswer(${index})">${answer}</button>`
  })
  document.getElementById("answers").innerHTML = answersHTML

  updateProgress()
  startTimer()
}

// Select Answer
function selectAnswer(index){
  selectedIndex = index
  let buttons = document.querySelectorAll(".answer-btn")
  buttons.forEach(btn => btn.classList.remove("selected"))
  buttons[index].classList.add("selected")
}

// Next Question (Highlight Correct / Wrong)
function nextQuestion(){
  clearInterval(timer)

  let buttons = document.querySelectorAll(".answer-btn")
  let correctIndex = currentQuiz[currentQuestion].correct

  // If no answer was selected (timeout), still highlight the correct answer
  if(selectedIndex === null){
    buttons.forEach((btn,i)=>{
      if(i === correctIndex) btn.classList.add("correct")
    })
  } else {
    // Highlight correct and wrong answers
    buttons.forEach((btn,i)=>{
      if(i === correctIndex) btn.classList.add("correct")
      if(i === selectedIndex && i !== correctIndex) btn.classList.add("wrong")
    })

    if(selectedIndex === correctIndex) score++
  }

  // Wait 1 second then go to next question
  setTimeout(()=>{
    currentQuestion++
    if(currentQuestion < currentQuiz.length){
      showQuestion()
    } else {
      showResult()
    }
  }, 1000)
}

// Show Result
function showResult(){
  document.getElementById("quiz-box").classList.add("hidden")
  document.getElementById("result-box").classList.remove("hidden")
  document.getElementById("score").innerText =
    "You scored " + score + " out of " + currentQuiz.length
}

// Restart Quiz
function restartQuiz(){
  location.reload()
}

// Timer
function startTimer(){
  clearInterval(timer)
  timeLeft = 10
  document.getElementById("time").innerText = timeLeft

  timer = setInterval(()=>{
    timeLeft--
    document.getElementById("time").innerText = timeLeft

    if(timeLeft <= 0){
      // Trigger nextQuestion even if nothing is selected
      nextQuestion()
    }
  },1000)
}

// Progress Bar
function updateProgress(){
  let progress = ((currentQuestion + 1) / currentQuiz.length) * 100
  document.getElementById("progress-bar").style.width = progress + "%"
}
function showCategorySelection(){
  document.getElementById("landing-page").classList.add("hidden")
  document.getElementById("category-selection").classList.remove("hidden")
}