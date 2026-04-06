import { useState } from "react";
import '../css/components/Card.css';
import IconStart from '../assets/images/icon-star.svg';

const Card = () => {

    const [rating, setRating] = useState(null);

    return (  
        <div className="card">
            <div className="start">
                <img src={IconStart} alt="icon-start"/>
            </div>
            <h1>How did we do?</h1>
            <p>
                Please let us know how we did with your support request. All feedback is appreciated to help us improve our offering!
            </p>
            <div className="container__qualification">
                {[1,2,3,4,5].map((num) => (
                    <label key={num} className="rating__label">
                        <input
                            type="radio"
                            name="rating"
                            value={num}
                            onChange={() => setRating(num)}
                        />
                        <span className={`circle ${rating === num ? "active" : ""}`}>
                            {num}
                        </span>
                    </label>
                ))}
            </div>
            <button 
                className="submit__btn"
                disabled={!rating}
                onClick={() => console.log("Rating:", rating)}
            >
                Submit
            </button>
        </div>
    );
}
 
export default Card;