export interface IProduct {
	id: string;
	title: string;
	subtitle: string | null;
	description: string | null;
	images: string[];
	thumbnail: string | null;
	productThumbnail: IProductThumbnail | null;
	handle: string | null;
	weight: number | null;
	height: number | null;
	width: number | null;
	length: number | null;
	hs_code: string | null;
	origin_country: string | null;
	mid_code: string | null;
	material: string | null;
	metadata: Record<string, unknown> | null;
	createdAt: string;
	updatedAt: string;
	status: 'ACTIVE' | 'INACTIVE'; // Assuming other statuses are possible
	userId: string | null;
	productCategoryId: string | null;
	productImages: IProductImages[];
	productCategory: IProductCategory | null;
	productCollections: IProductCollection[];
	variants: IProductVariant[];
	options: IProductOption[];
}

interface IProductThumbnail {
	id: string;
	url: string;
	alt: string;
	createdAt: string;
	updatedAt: string;
}

interface IProductImages {
	id: string;
	productId: string;
	imageId: string;
	order: number;
	createdAt: string;
	updatedAt: string;
	createdById: string | null;
	image: IProductImage;
}

interface IProductImage {
	id: string;
	url: string;
	alt: string;
	createdAt: string;
	updatedAt: string;
}

interface IProductCategory {
	// Define properties based on your needs
}

interface IProductCollection {
	// Define properties based on your needs
}

interface IProductVariant {
	id: string;
	productId: string;
	title: string;
	sku: string | null;
	barcode: string | null;
	ean: string | null;
	upc: string | null;
	inventoryQuantity: number;
	allowBackOrder: boolean;
	manageInventory: boolean;
	hsCode: string | null;
	originCountry: string | null;
	midCode: string | null;
	material: string | null;
	weight: number | null;
	height: number | null;
	length: number | null;
	width: number | null;
	variantRank: number;
	price: {
		s: number;
		e: number;
		d: number[];
	};
	inventory: number;
	metadata: Record<string, unknown> | null;
	createdAt: string;
	deletedAt: string | null;
	updatedAt: string;
	thumbnail: string | null;
	images: string[];
	createdById: string | null;
}

interface IProductOption {
	// Define properties based on your needs
}
