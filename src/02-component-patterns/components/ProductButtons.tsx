import { useCallback, useContext } from "react";
import { ProductContext } from "./ProductCard";
import styles from '../styles/styles.module.css';

export interface BtnProps {
  className?: string;
  style?: React.CSSProperties | undefined;
}

export const ProductButtons = ({ className, style }:BtnProps) => {

  const { increaseBy, counter, maxCount } = useContext( ProductContext );

  const isMaxReach = useCallback(()=> {
    return !!maxCount && counter === maxCount
  },[counter, maxCount])

  return (
    <div className={ `${styles.buttonsContainer} ${className}`} style={style}>
        <button 
          className={ styles.buttonMinus }
          onClick={()=>increaseBy(-1)}
        > - </button>
        <div className={styles.countLabel}> {counter} </div>
        <button 
          className={ `${styles.buttonAdd} ${ isMaxReach() ? styles.disable : ''}` }
          onClick={()=>increaseBy(1)}
        > + </button>
    </div>
  )
}