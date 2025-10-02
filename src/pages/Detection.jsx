import { useState } from "react";
import axios from "axios";

export default function Detection() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [emotion, setEmotion] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleUpload = async () => {
    if (!image) return;
    const formData = new FormData();
    formData.append("image", image);

    try {
      const res = await axios.post("http://localhost:5000/api/detect-emotion", formData);
      setEmotion(res.data.emotion);
    } catch (error) {
      console.error(error);
      setEmotion("Error detecting emotion 😢");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Emotion Detection</h1>
      <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md text-center">
        <input type="file" onChange={handleFileChange} className="mb-4" />
        {preview && (
          <img
            src={preview}
            alt="preview"
            className="w-64 h-64 object-cover rounded-lg mx-auto mb-4"
          />
        )}
        <button
          onClick={handleUpload}
          className="px-6 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-800 transition"
        >
          Detect Emotion
        </button>
        {emotion && (
          <div className="mt-4 text-xl font-semibold text-purple-600">
            Detected Emotion: {emotion}
          </div>
        )}
      </div>
    </div>
  );
}
