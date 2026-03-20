const PodcastCard = ({ title, description, category, duration, time, image, onListen }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg card-hover overflow-hidden">
      <img src={image} alt="Episódio" className="w-full h-48 object-cover" />
      <div className="p-6">
        <div className="flex items-center mb-3">
          <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs font-semibold mr-2">
            {category}
          </span>
          <span className="text-gray-500 text-xs">{duration}</span>
        </div>
        <h5 className="text-lg font-bold mb-2">{title}</h5>
        <p className="text-gray-600 text-sm mb-4">{description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">{time}</span>
          <button 
            onClick={onListen}
            className="text-blue-600 font-semibold hover:text-blue-700 text-sm"
          >
            Ouvir →
          </button>
        </div>
      </div>
    </div>
  );
};

export default PodcastCard;
