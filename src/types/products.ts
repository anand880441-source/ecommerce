export default interface ProductProps {
  product: {
    _id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    image: string;
  };
}