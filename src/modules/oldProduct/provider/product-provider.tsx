import { createContext, useContext, useEffect, useState, type FC } from 'react';
import { IProduct, IProductVariant } from '@/modules/types/product'; // Adjust the import path as needed

type ProductContextType = {
	product: IProduct | null | undefined;
	setProduct: (product: IProduct) => void;
	currentVariant: IProductVariant | null;
	setCurrentVariant: (variant: IProductVariant | null) => void;
};

const ProductContext = createContext<ProductContextType>({
	product: null,
	setProduct: (product: IProduct) => {},
	currentVariant: null,
	setCurrentVariant: (variant: IProductVariant | null) => {},
});

interface ProductProviderProps {
	children: React.ReactNode;
	product: IProduct | null | undefined;
	variant: IProductVariant | null;
}

const ProductProvider: FC<ProductProviderProps> = ({
	children,
	variant,
	product,
}) => {
	const [currentProduct, setCurrentProduct] = useState<
		IProduct | null | undefined
	>(product);
	const [currentVariant, setCurrentVariant] = useState<IProductVariant | null>(
		null
	);

	useEffect(() => {
		setCurrentProduct(product);
		setCurrentVariant(null);
	}, [product]);

	useEffect(() => {
		setCurrentVariant(variant);
	}, [variant]);

	return (
		<ProductContext.Provider
			value={{
				product: currentProduct,
				setProduct: setCurrentProduct,
				currentVariant,
				setCurrentVariant,
			}}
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
