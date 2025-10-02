// import { useEffect, useState } from "react";
// import axios from "axios";
// import "./../styles/Review.css";

// export default function Review() {
//   const [feedbacks, setFeedbacks] = useState([]);

//   useEffect(() => {
//     const fetchFeedbacks = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/feedback");
//         setFeedbacks(res.data);
//       } catch (err) {
//         console.error("Error fetching feedbacks", err);
//       }
//     };
//     fetchFeedbacks();
//   }, []);

//   return (
//     <div className="review-container">
//       <h2>User Reviews</h2>
//       {feedbacks.length === 0 ? (
//         <p>No feedback yet.</p>
//       ) : (
//         <ul className="review-list">
//           {feedbacks.map((fb) => (
//             <li key={fb._id} className="review-item">
//               <h3>{fb.name}</h3>
//               <p><strong>Email:</strong> {fb.email}</p>
//               <p>{fb.message}</p>
//               <small>{new Date(fb.createdAt).toLocaleString()}</small>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }





import { useEffect, useState } from "react";
import axios from "axios";
import "./../styles/Review.css";

export default function Review() {
  const [feedbacks, setFeedbacks] = useState([]);

  const fetchFeedbacks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/feedback");
      setFeedbacks(res.data);
    } catch (err) {
      console.error("Error fetching feedbacks", err);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  return (
    <div className="review-container">
      <h2>User Reviews</h2>
      {feedbacks.length === 0 ? (
        <p>No feedback yet.</p>
      ) : (
        <ul className="review-list">
          {feedbacks.map((fb) => (
            <li key={fb._id} className="review-item">
              <h3>{fb.name}</h3>
              <p><strong>Email:</strong> {fb.email}</p>
              <p>{fb.message}</p>
              <small>{new Date(fb.createdAt).toLocaleString()}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

