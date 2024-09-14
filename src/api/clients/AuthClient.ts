import { AxiosRequestConfig } from 'axios';
import { BaseClient } from './templates/BaseClient';
import { ISession } from '@/modules/types/auth';
import { SigninEmailFormSchema } from '@/modules/auth/sign-in/form/schema/sign-in-email';

export class AuthClient extends BaseClient {
	constructor() {
		super('store/auth');
	}

	async loginWithEmail(data: SigninEmailFormSchema) {
		return this.post('/login/email', data);
	}

	async logout() {
		return this.post('/logout');
	}

	async session(options?: AxiosRequestConfig) {
		const r = await this.get<ISession>('/session', options);
		console.log('sesssionssssssssss', r);
		return r;
	}
}
