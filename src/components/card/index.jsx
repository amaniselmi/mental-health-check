
const Card = ({ icon, title, description, onClick }) => {
  return (
    <div className="bg-white/40 backdrop-blur-sm rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-white/20 flex flex-col h-full">
      <div className="text-4xl text-green mb-4">{icon}</div>
      <h2 className="text-2xl font-bold text-light mb-2">{title}</h2>
      <p className="text-light/80 mb-4 flex-grow">{description}</p> {/* flex-grow ensures the description takes up remaining space */}
      <button
        className="bg-green text-light px-6 py-2 rounded-lg hover:bg-green/90 transition duration-300 w-full"
        onClick={onClick}
      >
        Start Check-In
      </button>
    </div>
  );
};
export default Card