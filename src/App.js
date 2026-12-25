import { Route, HashRouter as Router, Routes } from "react-router-dom";
import { anxietyQuestions, depressionQuestions, generalQuestions, stressQuestions } from "./data/quizData";
import Home from "./pages/home";
import Quiz from "./pages/quiz";
import Results from "./pages/results";

function App() {
  return (
    <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quiz/depression" element={<Quiz quizData={depressionQuestions} />} />
            <Route path="/quiz/anxiety" element={<Quiz quizData={anxietyQuestions} />} />
            <Route path="/quiz/stress" element={<Quiz quizData={stressQuestions} />} />
            <Route path="/quiz/general" element={<Quiz quizData={generalQuestions}/>} /> 
            <Route path="/results" element={<Results/>} /> 
          </Routes>
    </Router>
  );
}

export default App;