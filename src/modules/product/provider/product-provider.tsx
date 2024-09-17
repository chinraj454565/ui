import { createContext, useContext, useEffect, useState, type FC } from 'react';
import { IProduct } from '@/modules/types/product'; // Adjust the import path as needed

type ProductContextType = {
	product: IProduct | null | undefined;
	setProduct: (product: IProduct) => void;
};

const ProductContext = createContext<ProductContextType>({
	product: null,
	setProduct: (product: IProduct) => {},
});

interface ProductProviderProps {
	children: React.ReactNode;
	product: IProduct | null | undefined;
}

const ProductProvider: FC<ProductProviderProps> = ({ children, product }) => {
	const [currentProduct, setCurrentProduct] = useState<
		IProduct | null | undefined
	>(product);

	useEffect(() => {
		setCurrentProduct(product);
	}, [product]);

	return (
		<ProductContext.Provider
			value={{ product: currentProduct, setProduct: setCurrentProduct }}
		>
			{children}
		</ProductContext.Provider>
	);
};

export const useProduct = () => {
	const context = useContext(ProductContext);

	if (!context) {
		throw new Error('useProduct must be used within a ProductProvider');
	}

	return context;
};

export default ProductProvider;
