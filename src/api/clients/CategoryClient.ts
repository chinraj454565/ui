import { ICategory } from '@/modules/types/category';
import { CrudClient } from './templates/CrudClient';

export class CategoryClient extends CrudClient<ICategory> {
	constructor() {
		super('store/catalog/categories');
	}

	async getParentCategories(params?: any) {
		return await this.get<ICategory>("/parents", { params })
	}


}
