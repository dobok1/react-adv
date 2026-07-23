import { createContext, ReactElement } from "react";
import { useProduct } from "../hooks/useProduct";
import { ProductContextProps, Product, onChangerArgs } from "../interfaces/interfaces";
import styles from "../styles/styles.module.css";

export const ProductContext = createContext({} as ProductContextProps);
const { Provider } = ProductContext;

export interface Props {
  product: Product;
  className?: string;
  children?: ReactElement | ReactElement[];
  style?: React.CSSProperties | undefined;
  onChange?: (args:onChangerArgs)=> void;
  value?: number;
}

export const ProductCard = ({ product, children, className, style, onChange, value }: Props) => {
  const {counter, increaseBy}  = useProduct({ onChange, product, value }); 

  return (
    <Provider value={{
      counter,
      increaseBy,
      product
    }}>
      <div 
        className={ `${styles.productCard} ${ className }`}
        style={style} 
      >
        {children}      
      </div>
    </Provider>
  )
}