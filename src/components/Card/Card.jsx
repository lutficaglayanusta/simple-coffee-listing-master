import css from "./Card.module.css";

const Card = ({ coffee }) => {
  return (
    <>
      
      <li className={css.item}>
        <img className={css.image} src={coffee.image} alt="" />
        <div className={css.menu}>
          <p className={css.name}>{coffee.name}</p>
          <p className={css.price}>{coffee.price}</p>
        </div>
        <div className={css.menu}>
          {
            coffee.rating ? <img src="../../../Star_fill.svg" alt="" /> : <img src="../../../Star.svg"/>
          }
          
          <p className={css.rating}>
            {coffee.rating} <span className={css.votes}>{ coffee.rating ? `(${coffee.votes})` : "No ratings" }</span>
          </p>
          <p className={css.out}>{!coffee.available && "Sold Out"}</p>
        </div>
        {
          coffee.popular && <p className={css.popular}>Popular</p>
        }
        
      </li>
    </>
  );
};

export default Card;
