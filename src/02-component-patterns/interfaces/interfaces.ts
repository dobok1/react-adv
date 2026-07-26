import { JSX } from "react";
import { Props as ProductCardProps } from "../components/ProductCard";
import { TitleProps } from "../components/ProductTitle";
import { ImageProps } from "../components/ProductImage";
import { BtnProps } from "../components/ProductButtons";

export interface Product {
  id: string;
  image?: string;
  title: string;
}

export interface ProductContextProps {
  counter: number;
  product: Product;
  maxCount?: number;
  
  increaseBy: (value: number) => void;
}

export interface ProductCardHOCProps {
  ({ product, children }: ProductCardProps): JSX.Element;
  Title: (Props: TitleProps) => JSX.Element;
  Image: (Props: ImageProps) => JSX.Element;
  Buttons: (Props: BtnProps) => JSX.Element;
}

export interface onChangerArgs {
  product: Product;
  count: number;
}


export interface ProductInCart extends Product {
  count: number;
}

export interface InitialValues {
  count?: number;
  maxCount?: number;
}

export interface ProductCartHandlers {
  count: number;
  isMaxCountReached: boolean;
  maxCount?: number;
  product: Product;

  increaseBy: (value: number) => void;
  reset: ()=> void;
}