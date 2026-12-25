import { useState } from 'react';
import { FaFire, FaHeartbeat, FaMeh, FaQuestion, FaSadTear, FaSmile, FaTimes, FaTired } from 'react-icons/fa';
import { MdArrowBack, MdPrivacyTip } from 'react-icons/md';
import { useNavigate } from 'react-router-dom'; // For navigation



const Quiz = ({ quizData }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const navigate = useNavigate();

  const handleAnswer = (score) => {
    setAnswers([...answers, score]);
    if (currentQuestion < quizData?.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const totalScore = answers.reduce((sum, score) => sum + score, 0);
      navigate('/results', { state: { totalScore, quizType: 'depression' } }); // Pass quizType for feedback
    }
  };
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  // Map quiz categories to icons
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Depression':
        return <FaSadTear className="inline-block mr-2 text-2xl" />;
      case 'Anxiety':
        return <FaHeartbeat className="inline-block mr-2 text-2xl" />;
      case 'Stress':
        return <FaTired className="inline-block mr-2 text-2xl" />;
      case 'General':
        return <FaQuestion className="inline-block mr-2 text-2xl" />;
      default:
        return null;
    }
  };
  
  return (
    <div className="relative h-screen w-screen">
      
      {/* Background Image */}
      <img
        className="absolute inset-0 w-full h-full object-cover z-0 blur-sm"
        alt="Background"
        src={quizData?.background}
      />

      {/* Gradient Overlay (Darker) */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark/100 to-transparent z-0"></div>
      {/* Title and Icon in Top-Left Corner */}
      <div className="absolute top-4 left-4 flex items-center text-white text-2xl font-bold z-20 drop-shadow-lg">
        {getCategoryIcon(quizData?.category)}
        <span>{quizData?.category}</span>
      </div>
      {/* Go Back Button */}
      <button
        className="lg:block hidden absolute bottom-6 left-4 text-white text-5xl hover:text-green transition duration-300 z-20 drop-shadow-md"
        onClick={() => navigate(-1)} // Go back to the previous page
      >
        <MdArrowBack />
      </button>

      {/* Info Hint */}
      <button
        className="absolute top-4 right-4 text-white text-2xl hover:text-green transition duration-300 z-20 drop-shadow-lg"
        onClick={openModal}
      >
        <MdPrivacyTip/>
      </button>
      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white p-6 rounded-lg lg:w-[40%] md:w-full  mx-4 flex flex-col gap-4">
            <h2 className="text-2xl font-bold">{quizData?.framework?.name}</h2>
            <p className="text-gray-700">{quizData?.framework?.description}</p>
            {quizData?.framework?.link && 
              <a
                href={quizData?.framework?.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue hover:underline"
              >
                Learn more about {quizData?.framework?.name}
              </a>
            }
            <button
              className="mt-4 bg-green text-white px-4 py-2 rounded-lg hover:bg-green/90 transition duration-300 self-end"
              onClick={closeModal}
            >
              Close
            </button>
          </div>
        </div>
      )}
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-light p-8">
        <h2 className="lg:text-4xl text-2xl font-bold mb-7 text-center drop-shadow-lg">
          {quizData?.questions[currentQuestion].text}
        </h2>
        <div className="space-y-4 w-full max-w-md">
        {quizData?.questions[currentQuestion].options.map((option, index) => {
            // Assign an icon based on the option index
            let icon;
            switch (index) {
              case 0: // First option
                icon = <FaTimes className="inline-block mr-2 text-red-600 text-xl" />;
                break;
              case 1: // Second option
                icon = <FaMeh className="inline-block mr-2 text-yellow-600 text-xl" />;
                break;
              case 2: // Third option
                icon = <FaSmile className="inline-block mr-2 text-green-600 text-xl" />;
                break;
              case 3: // Fourth option
                icon = <FaFire className="inline-block mr-2 text-orange-600 text-xl" />;
                break;
              default:
                icon = null;
            }

            return (
              <button
                key={index}
                className="flex place-items-center gap-2 bg-white/60 backdrop-blur-sm rounded-lg p-4 w-full text-left hover:bg-white/30 transition duration-300 text-dark"
                onClick={() => handleAnswer(option.score)}
              >
                {icon} {/* Render the icon */}
                {option.text}
              </button>
            );
          })}
        </div>
        <p className="mt-10 text-light/80">
          Question {currentQuestion + 1} of {quizData?.questions?.length}
        </p>
      </div>
    </div>
  );
};

export default Quiz;