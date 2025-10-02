import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-6">
      <h1 className="text-5xl font-bold mb-4">Facial Emotion Detection</h1>
      <p className="text-lg max-w-xl text-center mb-6">
        Detect emotions like Happy, Sad, Angry, Fear, Surprise, and Neutral using AI.
        Upload an image or use your webcam to get started.
      </p>
      <Link to="/detection">
        <button className="px-6 py-3 bg-white text-indigo-600 font-semibold rounded-xl shadow-lg hover:bg-gray-100 transition">
          Start Detection
        </button>
      </Link>
    </div>
  );
}
