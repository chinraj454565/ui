import { IIngredient } from '@/modules/types/ingredient';
import { CrudClient } from './templates/CrudClient';

export class IngredientClient extends CrudClient<IIngredient> {
  constructor() {
    super('store/ingredient');
  }
}

