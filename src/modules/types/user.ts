export interface IUser {
	id: string;
	firstName: string;
	lastName: string;
	email: string;
	avatarUrl: string;
	metadata: Record<string, any>;
	role: UserRole;
	createdAt: string;
	updatedAt: string;
}

export enum UserRole {
	ADMIN = 'ADMIN',
	SUPER_ADMIN = 'SUPER_ADMIN',
	MEMBER = 'MEMBER',
	AUTHOR = 'AUTHOR',
}
