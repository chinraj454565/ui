import { BaseClient } from "./templates/BaseClient";

export interface IDynamicLink {
  id: string;
  image: string;
  url: string;
  order: number;
  text?: string;
  metadata?: Record<string, any>;
}
export interface IDynamicLinkGroupMetadata {
  pageTitle?: string;
  description?: string;
}
export interface IDynamicLinkGroup {
  id: string;
  slug: string;
  title: string;
  links: IDynamicLink[];
   metadata?: IDynamicLinkGroupMetadata;
}

export class DynamicLinkClient extends BaseClient {
  constructor() {
    // super("store/dynamic-link");
    super("store/dynamic-link-groups");
  }

  async findBySlug(slug: string) {
    // return this.get<IDynamicLinkGroup>(`/${slug}`);
      return this.get<IDynamicLinkGroup>(`/slug/${slug}`);
  }
}
