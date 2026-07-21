import { useContext } from "react";
import { ProductContext } from "./ProductCard";
import styles from '../styles/styles.module.css';

export interface TitleProps {
  title? : string;
  className?: string;
  style?: React.CSSProperties | undefined;
}

export const ProductTitle = ({ title, className, style }: TitleProps) => {
  const {product} = useContext(ProductContext);

  return (
    <span 
      className={ `${styles.productDescription} ${className}`} 
      style={style} 
    > 
    { title ? title : product.title }
    </span>
  )
}