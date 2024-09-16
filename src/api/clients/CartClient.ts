import { ICart } from '@/modules/types/cart';
import { CrudClient } from './templates/CrudClient';
import { IAddItemToWishlist } from '../../modules/cart/types/add-item.wishlist';

export class CartClient extends CrudClient<ICart> {
	constructor() {
		super('store/carts');
	}

	async findByCustomerId() {
		return this.get<ICart>(`/customer`);
	}

	async deleteCartItem(id: string, line_id: string) {
		return this.delete<ICart>(`/${id}/line-items/${line_id}`);
	}

	async updateCartItemQuantityById(
		id: string,
		line_id: string,
		quantity: number
	) {
		return this.put<ICart>(`/${id}/line-items/${line_id}`, { quantity });
	}

	async addItemToWishlist(data: IAddItemToWishlist) {
		return this.post<ICart>(`/${data.id}/line-items/wishlist`, {
			lineId: data.lineId,
			productId: data.productId,
		});
	}

	async addLineItem(
		cartId: string,
		data: { variantId: string; quantity: number }
	) {
		return this.post<ICart>(`/${cartId}/line-items`, data);
	}

	// async updatePassword(data: UpdatePasswordFormSchema) {
	// 	return this.put<ICart>('/profile/password', data);
	// }

	// async invitations(params?: IApiParams) {
	// 	return this.get<IInvitation[]>('/invitation', { params });
	// }

	// async resendInvitation(data: IResendInvitationBody) {
	// 	return this.post<IInvitation>(`/invitation/resend`, data);
	// }

	// async deleteInvitation(id: string) {
	// 	return this.delete<IInvitation>(`/invitation/${id}`);
	// }
}
