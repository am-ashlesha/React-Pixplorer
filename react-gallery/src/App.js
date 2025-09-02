import './assets/tailwind.css';
import './assets/main.css';
import React, { useState, useEffect } from "react";

function App() {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [term, setTerm] = useState("nature");

  useEffect(() => {
    setIsLoading(true);
    fetch(`https://pixabay.com/api/?key=${process.env.REACT_APP_PIXABAY_API_KEY}&q=${term}&image_type=photo&pretty=true`)
      .then((res) => res.json())
      .then((data) => {
        setImages(data.hits);
        setIsLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setIsLoading(false);
      });
  }, [term]);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center text-purple-600 mb-6">Pixabay Image Search</h1>
      
      <div className="flex justify-center mb-6">
        <input
          type="text"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          placeholder="Search for images..."
          className="border border-gray-300 rounded px-4 py-2 w-full max-w-md shadow"
        />
      </div>

      {isLoading ? (
        <p className="text-center text-gray-500">Loading images...</p>
      ) : images.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((image) => (
            <div key={image.id} className="max-w-sm rounded overflow-hidden shadow-lg">
              <img
                src={image.webformatURL}
                alt={image.tags}
                className="w-full h-48 object-cover"
              />
              <div className="px-6 py-4">
                <div className="font-bold text-purple-500 text-xl mb-2">{image.user}</div>
                <ul>
                  <li><strong>Views:</strong> {image.views}</li>
                  <li><strong>Downloads:</strong> {image.downloads}</li>
                  <li><strong>Likes:</strong> {image.likes}</li>
                </ul>
              </div>
              <div className="px-6 py-4">
                {image.tags.split(',').map((tag) => (
                  <span key={tag} className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2">
                    #{tag.trim()}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-red-500">No results found.</p>
      )}
    </div>
  );
}

export default App;
