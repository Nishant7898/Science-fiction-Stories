import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const StoryDetails = () => {
  const { id } = useParams();
  const [story, setStory] = useState(null);
  const apiUrl = import.meta.env.VITE_STORY_API;
  const navigate = useNavigate();

  useEffect(() => {
    fetch(apiUrl)
      .then(res => res.json())
      .then(data => {
        const selected = data.find(item => item._id === id);
        setStory(selected);
      })
      .catch(err => console.error(err));
  }, [id]);

  if (!story) return <p className="text-white text-center mt-10">Loading...</p>;

  return (
    <div className="p-10 text-white">
      <button onClick={() => navigate(-1)} className="mb-4 px-4 py-2 bg-indigo-600 rounded">Back</button>
      <h2 className="text-3xl font-bold mb-4">{story.Title}</h2>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {story.Image?.map((img, idx) => (
          <img
            key={idx}
            src={`https://ik.imagekit.io/dev24/${img}`}
            alt={`img-${idx}`}
            className="w-full h-40 object-contain rounded"
          />
        ))}
      </div>

      <h3 className="text-xl font-semibold mb-2">Story Adventure</h3>
      {story.Storyadvenure?.content?.map((c, idx) => (
        <div key={idx} className="mb-4">
          {c.Storyimage?.map((img, i) => (
            <img
              key={i}
              src={`https://ik.imagekit.io/dev24/${img}`}
              alt={`story-${i}`}
              className="w-full h-32 object-contain mb-2 rounded"
            />
          ))}
          {c.Paragraph?.map((p, i) => (
            <p key={i} className="text-gray-300 mb-1">{p}</p>
          ))}
        </div>
      ))}

      {/* Optional: WordExplore or BrainQuest sections */}
    </div>
  );
};

export default StoryDetails;
