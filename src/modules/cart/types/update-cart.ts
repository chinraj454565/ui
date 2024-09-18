interface IAddress {
	first_name: string;
	// Add other address fields as needed, for example:
	// last_name: string;
	// address_1: string;
	// city: string;
	// country_code: string;
	// postal_code: string;
}

interface IDiscount {
	code: string;
}

export interface IUpdateCart {
	billing_address?: IAddress;
	shipping_address?: IAddress;
	discounts?: IDiscount[];
	customer_id?: string;
}
