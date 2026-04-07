import '../css/components/Sucess.css';
import IconSucess from '../assets/images/illustration-thank-you.svg';

const Sucess = ({ rating, total }) => {
  return (
    <div className="sucess">
      <img src={IconSucess} alt="icon-sucess" />
      <div className="qualification">
        <p>
          You selected <span className='number'>{rating}</span> out of <span className='number'>{total}</span>
        </p>
      </div>
      <h1>Thank you!</h1>
      <span>
        We appreciate you taking the time to give a rating. If you ever need more support, don’t hesitate to get in touch!
      </span>
    </div>
  );
};

export default Sucess;