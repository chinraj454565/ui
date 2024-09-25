import { IUser } from './user';

export interface ISession {
	customer: IUser & {
		iat: number;
		exp: number;
	};
}
