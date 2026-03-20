const NewsCard = ({ title, description, category, time, image, readMore }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg card-hover">
      <div className="image-overlay">
        <img src={image} alt={category} className="w-full h-56 object-cover" />
      </div>
      <div className="p-6">
        <span className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-semibold mb-3">
          {category}
        </span>
        <h4 className="text-xl font-bold mb-3 line-clamp-2">{title}</h4>
        <p className="text-gray-600 mb-4 line-clamp-3">{description}</p>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">{time}</span>
          <button 
            onClick={readMore}
            className="text-blue-600 font-semibold hover:text-blue-700"
          >
            Ler mais →
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
