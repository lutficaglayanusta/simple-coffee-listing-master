import css from "./Button.module.css"

const Button = ({setFilter}) => {
  return (
    <div className={css.change}>
          <button onClick={()=>setFilter(false)}>All Products</button>
          <button onClick={()=>setFilter(true)}>Available Now</button>
    </div>
  )
}

export default Button
