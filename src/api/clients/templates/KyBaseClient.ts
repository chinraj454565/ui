import { kf } from "@/api/fetcher";
import { Options as KyOptions } from "ky";
import { IApiResponse } from "../../types";

export class KyBaseClient {
  private readonly prefix: string;

  constructor(prefix?: string) {
    this.prefix = prefix ? `${prefix}` : "";
  }

  private buildFallback<T extends { [key: string]: any }>(
    status: number,
    message: string
  ): IApiResponse<T> {
    return {
      success: false,
      statusCode: status || 500,
      data: null,
      errors: { message },
      path: "",
      message,
    };
  }

  private async parseJsonSafe<T extends { [key: string]: any }>(
    res: any
  ): Promise<IApiResponse<T>> {
    try {
      const contentType = (res?.headers?.get?.("content-type") as string) || "";
      if (!contentType.includes("application/json")) {
        // Try to read a small preview for logging but don't block on it
        try {
          const preview = await res?.text?.();
          console.warn("KyBaseClient: Non-JSON response, skipping parse", {
            status: res?.status,
            contentType,
            preview: typeof preview === "string" ? preview.slice(0, 200) : "",
          });
        } catch {}
        return this.buildFallback<T>(res?.status, "Non-JSON response");
      }
      const json = (await res.json()) as IApiResponse<T>;
      return json;
    } catch (err) {
      console.warn("KyBaseClient: Failed to parse JSON, skipping", err);
      return this.buildFallback<T>(res?.status, "Invalid JSON response");
    }
  }

  protected async get<T extends { [key: string]: any }>(
    path: string,
    options?: KyOptions
  ): Promise<IApiResponse<T>> {
    try {
      const res = await kf.get(this.prefix + path, options);
      return await this.parseJsonSafe<T>(res);
    } catch (err) {
      console.warn("KyBaseClient.get: request failed, skipping", err);
      return this.buildFallback<T>(503, "Request failed");
    }
  }

  protected async post<
    T extends { [key: string]: any },
    B extends { [key: string]: any } | any = any
  >(path: string, body?: B, options?: KyOptions): Promise<IApiResponse<T>> {
    try {
      const res = await kf.post(this.prefix + path, {
        json: body,
        ...options,
      });
      return await this.parseJsonSafe<T>(res);
    } catch (err) {
      console.warn("KyBaseClient.post: request failed, skipping", err);
      return this.buildFallback<T>(503, "Request failed");
    }
  }

  protected async put<
    T extends { [key: string]: any },
    B extends { [key: string]: any } | any = any
  >(path: string, body: B, options?: KyOptions): Promise<IApiResponse<T>> {
    try {
      const res = await kf.put(this.prefix + path, {
        json: body,
        ...options,
      });
      return await this.parseJsonSafe<T>(res);
    } catch (err) {
      console.warn("KyBaseClient.put: request failed, skipping", err);
      return this.buildFallback<T>(503, "Request failed");
    }
  }

  protected async delete<T extends { [key: string]: any }>(
    path: string,
    options?: KyOptions
  ): Promise<IApiResponse<T>> {
    try {
      const res = await kf.delete(this.prefix + path, options);
      return await this.parseJsonSafe<T>(res);
    } catch (err) {
      console.warn("KyBaseClient.delete: request failed, skipping", err);
      return this.buildFallback<T>(503, "Request failed");
    }
  }

  protected async patch<
    T extends { [key: string]: any },
    B extends { [key: string]: any } | any = any
  >(path: string, body: B, options?: KyOptions): Promise<IApiResponse<T>> {
    try {
      const res = await kf.patch(this.prefix + path, {
        json: body,
        ...options,
      });
      return await this.parseJsonSafe<T>(res);
    } catch (err) {
      console.warn("KyBaseClient.patch: request failed, skipping", err);
      return this.buildFallback<T>(503, "Request failed");
    }
  }

  async postForm<
    T extends { [key: string]: any },
    B extends { [key: string]: any } | any = any
  >(path: string, body?: B, options?: KyOptions): Promise<IApiResponse<T>> {
    const formData = new FormData();
    if (body) {
      Object.entries(body).forEach(([key, value]) => {
        formData.append(key, value as string | Blob);
      });
    }
    try {
      const res = await kf.post(this.prefix + path, {
        body: formData,
        ...options,
      });
      return await this.parseJsonSafe<T>(res);
    } catch (err) {
      console.warn("KyBaseClient.postForm: request failed, skipping", err);
      return this.buildFallback<T>(503, "Request failed");
    }
  }

  protected async putForm<
    T extends { [key: string]: any },
    B extends { [key: string]: any } | any = any
  >(path: string, body?: B, options?: KyOptions): Promise<IApiResponse<T>> {
    const formData = new FormData();
    if (body) {
      Object.entries(body).forEach(([key, value]) => {
        formData.append(key, value as string | Blob);
      });
    }
    try {
      const res = await kf.put(this.prefix + path, {
        body: formData,
        ...options,
      });
      return await this.parseJsonSafe<T>(res);
    } catch (err) {
      console.warn("KyBaseClient.putForm: request failed, skipping", err);
      return this.buildFallback<T>(503, "Request failed");
    }
  }
}
