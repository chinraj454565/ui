import { ICustomer } from '@/modules/types/cart';
import { CrudClient } from './templates/CrudClient';

export class CustomerClient extends CrudClient<ICustomer> {
	constructor() {
		super('store/customer/me');
	}

	async getCurrentCustomer() {
		return await this.get<ICustomer>('');
	}

	// async getCustomerOrders(id: string) {
	// 	return this.get<ICustomer>(`/${id}/orders`);
	// }

	// Add more customer-specific methods as needed
}
