import { useState } from 'react';
import '../css/components/Card.css';
import IconStart from '../assets/images/icon-star.svg';

const Card = ({ onSubmit }) => {
  const [rating, setRating] = useState(null);

  const handleSubmit = () => {
    if (!rating) return;
    onSubmit(rating);
  };

  return (
    <div className="card">
        <div className="start">
            <img src={IconStart} alt="icon-start" />
        </div>
        <h1>How did we do?</h1>
        <p>
            Please let us know how we did with your support request. All feedback is appreciated to help us improve our offering!
        </p>
        <div className="container__qualification">
            {[1, 2, 3, 4, 5].map((num) => (
                <label key={num} className="rating__label">
                    <input
                        type="radio"
                        name="rating"
                        value={num}
                        checked={rating === num}
                        onChange={() => setRating(num)}
                    />
                    <span className={rating === num ? 'circle active' : 'circle'}>
                    {num}
                    </span>
                </label>
            ))}
        </div>
        <button
            className="submit__btn"
            disabled={!rating}
            onClick={handleSubmit}
        >
            Submit
        </button>
    </div>
  );
};

export default Card;