import { FaHeartbeat, FaQuestion, FaSadTear, FaTired } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/card';
const Home = () => {
    const navigate = useNavigate();

    const handleCardClick = (type) => {
      navigate(`/quiz/${type}`);
    };

  return (
    <div className="relative min-h-screen w-screen">
      {/* Background Image */}
      <img
    className="absolute inset-0 w-full h-full object-cover z-0"
        alt="Foggy forest background"
        src="https://images.unsplash.com/photo-1503435980610-a51f3ddfee50"
      />

      {/* Gradient Overlay (Darker) */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark/90 to-transparent  z-0"></div>
      {/* Logo */}
      <img
          src="../logo.ico"
          alt="App Logo"
          className="absolute w-24 h-24 mb-2 z-20 bg-transparent" 
        />
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-start h-full text-light p-8 pt-40">
        {/* Gradient h1 */}
        <h1 className="text-4xl font-bold mb-6 text-center bg-gradient-to-r from-green to-blue bg-clip-text text-transparent">
         Welcome to Mood: Take a Moment to Check In with Yourself
        </h1>

        {/* p with Green Shadow */}
        <p className="text-xl mb-8 text-center max-w-2xl text-light drop-shadow-[0_1px_2px_rgba(74,111,93,0.5)]">
          Take a moment to reflect on your feelings and discover ways to improve your mental well-being.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl px-4">
          <Card
            icon={<FaSadTear />}
            title="Depression"
            description="Feeling sad or hopeless?"
            onClick={() => handleCardClick('depression')}
          />
          <Card
            icon={<FaHeartbeat />}
            title="Anxiety"
            description="Feeling nervous or on edge?"
            onClick={() => handleCardClick('anxiety')}
          />
          <Card
            icon={<FaTired />}
            title="Stress"
            description="Feeling overwhelmed or tired?"
            onClick={() => handleCardClick('stress')}
          />
          <Card
            icon={<FaQuestion />}
            title="Not Sure?"
            description="Help me figure it out."
            onClick={() => handleCardClick('general')}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;