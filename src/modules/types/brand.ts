import { IImage } from './image';
import { IUser } from './user';

export interface IBrand {
	id: string;
	title: string;
	description: string | null;
	handle: string;
	imageId: string | null;
	createdAt: Date;
	updatedAt: Date;
	deletedAt: Date | null;
	metadata: Record<string, any> | null;
	createdById: string | null;
	createdBy: IUser | null;
	image: IImage | null;
	productCount: number;
}
