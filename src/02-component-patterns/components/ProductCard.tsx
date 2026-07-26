import { createContext, JSX } from 'react';
import { useProduct } from "../hooks/useProduct";
import { ProductContextProps, Product, onChangerArgs, InitialValues, ProductCartHandlers } from '../interfaces/interfaces';
import styles from "../styles/styles.module.css";

export const ProductContext = createContext({} as ProductContextProps);
const { Provider } = ProductContext;

export interface Props {
  product: Product;
  className?: string;
  // children?: ReactElement | ReactElement[];
  children: ( args: ProductCartHandlers ) => JSX.Element;
  style?: React.CSSProperties | undefined;
  onChange?: (args:onChangerArgs)=> void;
  value?: number;
  initialValues?: InitialValues
}

export const ProductCard = ({ product, children, className, style, onChange, value, initialValues }: Props) => {
  const {counter, maxCount, isMaxCountReached, increaseBy, reset}
    = useProduct({ onChange, product, value, initialValues }); 

  return (
    <Provider value={{
      counter,
      product, 
      maxCount,
      increaseBy,
    }}>
      <div 
        className={ `${styles.productCard} ${ className }`}
        style={style} 
      >
        {children({
          count:counter,
          isMaxCountReached,
          maxCount: initialValues?.maxCount,
          product,
          
          increaseBy,
          reset
        })}      
      </div>
    </Provider>
  )
}