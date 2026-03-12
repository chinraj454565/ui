import { IUser } from "./user"

export interface IBrand {
  id: string;
  title: string;
  description: string | null;
  handle: string;
  image: string | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  metadata: Record<string, any> | null;
  createdById: string | null;
  createdBy: IUser | null;
  productCount: number;
  name?: string;
  slug?: string;
}

