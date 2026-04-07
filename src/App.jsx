import './css/globals.css';
import { useState } from 'react';
import Card from "./components/Card"
import Sucess from './components/Sucess';

function App() {

  const [selectedRating, setSelectedRating] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (rating) => {
    if(!rating) return;

    setSelectedRating(rating);
    setIsSubmitted(true);
  };

  return (
    <div className='container__app'>
      {isSubmitted ? (
        <Sucess rating={selectedRating} total={5} />
      ) : (
        <Card onSubmit={handleSubmit} />
      )}
    </div>
  )
}

export default App; 