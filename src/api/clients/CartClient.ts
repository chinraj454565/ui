import { ICart } from '@/modules/types/cart';
import { CrudClient } from './templates/CrudClient';

export class CartClient extends CrudClient<ICart> {
	constructor() {
		super('store/carts');
	}

	async findByCustomerId() {
		return this.get<ICart>(`/customer`);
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
