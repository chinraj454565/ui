import { IApiParams, IApiResponse } from "@/api/types/index";
import { Options } from "ky";
import { KyBaseClient } from "./KyBaseClient";

export class KyCrudClient<
  T extends Record<string, any> = Record<string, any>,
  C extends Record<string, any> = Record<string, any>,
  U extends Record<string, any> = Record<string, any>,
> extends KyBaseClient {
  private containsImage: boolean;

  constructor(endpoint: string, containsImage: boolean = false) {
    super(endpoint);
    this.containsImage = containsImage;
  }

  async all(
    params?: IApiParams,
    options?: Options,
  ): Promise<IApiResponse<T[]>> {
    return this.get<T[]>("/", { searchParams: params, ...options });
  }

  async one(id: string, options: Options): Promise<IApiResponse<T>> {
    return this.get<T>(`/${id}`, options);
  }

  async create(data: C): Promise<IApiResponse<T>> {
    return this.containsImage
      ? this.postForm<T>("/", data)
      : this.post<T>("/", data);
  }

  async createForm(data: FormData): Promise<IApiResponse<T>> {
    return this.postForm<T>("/", data);
  }

  async update(id: string, data: U): Promise<IApiResponse<T>> {
    return this.containsImage
      ? this.putForm<T>(`/${id}`, data)
      : this.put<T>(`/${id}`, data);
  }

  async remove(id: string): Promise<IApiResponse<T>> {
    return this.delete<T>(`/${id}`);
  }
}
