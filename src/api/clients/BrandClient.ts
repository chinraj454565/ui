import { IBrand } from '@/modules/types/brand';
import { CrudClient } from './templates/CrudClient';

export class BrandClient extends CrudClient<IBrand> {
	constructor() {
		super('store/brand');
	}

	async findByHandler(handle: string) {
		return this.get(`/handle/${handle}`);
	}
}
