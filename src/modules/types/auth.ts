import { IUser } from './user';

export interface ISession {
	user: IUser & {
		iat: number;
		exp: number;
	};
}
