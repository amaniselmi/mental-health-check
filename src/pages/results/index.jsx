import { useLocation, useNavigate } from 'react-router-dom';

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { totalScore, quizType } = location.state || { totalScore: 0, quizType: 'general' };

  const getFeedback = (score, type) => {
    switch (type) {
      case 'depression':
        if (score <= 4) return "Your score suggests minimal depression. Keep up the good work!";
        if (score <= 9) return "Your score suggests mild depression. Consider exploring self-care techniques.";
        if (score <= 14) return "Your score suggests moderate depression. It might be helpful to seek support.";
        if (score <= 19) return "Your score suggests moderately severe depression. Please consider reaching out to a professional.";
        return "Your score suggests severe depression. It’s important to seek professional help.";
      case 'anxiety':
        if (score <= 4) return "Your score suggests minimal anxiety. Keep up the good work!";
        if (score <= 9) return "Your score suggests mild anxiety. Consider exploring relaxation techniques.";
        if (score <= 14) return "Your score suggests moderate anxiety. It might be helpful to seek support.";
        return "Your score suggests severe anxiety. Please consider reaching out to a professional.";
      case 'stress':
        if (score <= 7) return "Your score suggests normal stress levels. Keep up the good work!";
        if (score <= 9) return "Your score suggests mild stress. Consider exploring stress management techniques.";
        if (score <= 12) return "Your score suggests moderate stress. It might be helpful to seek support.";
        if (score <= 16) return "Your score suggests severe stress. Please consider reaching out to a professional.";
        return "Your score suggests extremely severe stress. It’s important to seek professional help.";
      default: // General well-being
        if (score <= 10) return "Your responses suggest minimal symptoms. Keep up the good work!";
        if (score <= 20) return "Your responses suggest some areas of concern. Consider exploring self-care techniques or seeking support.";
        return "Your responses suggest significant concerns. Please consider reaching out to a professional for further evaluation.";
    }
  };

  return (
    <div className="relative h-screen w-screen">
      {/* Background Image */}
      <img
        className="absolute inset-0 w-full h-full object-cover"
        alt="help and support background"
        src="https://images.unsplash.com/photo-1541976844346-f18aeac57b06"
      />

      {/* Gradient Overlay (Darker) */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark/90 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-light p-8">
        <h2 className="text-3xl font-bold mb-4 text-center">Your Results</h2>
        <p className="text-xl mb-8 text-center">
          Total Score: <span className="font-bold">{totalScore}</span>
        </p>
        <p className="text-xl mb-8 text-center max-w-2xl">
          {getFeedback(totalScore, quizType)}
        </p>
        <button
          className="bg-green text-light px-6 py-2 rounded-lg hover:bg-green/90 transition duration-300"
          onClick={() => navigate('/')}
        >
          Return Home
        </button>
      </div>
    </div>
  );
};

export default Results;