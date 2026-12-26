import { ProductComponent } from '@@types/index';

export const formatProductComponent = ({ name, quantity }: ProductComponent) => (quantity > 1 ? `${name} ${quantity}개` : name);
