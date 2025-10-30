import { BaseClient } from "./templates/BaseClient";

export interface IDynamicLink {
  id: string;
  image: string;
  url: string;
  order: number;
  text?: string;
  metadata?: Record<string, any>;
}

export interface IDynamicLinkGroup {
  id: string;
  slug: string;
  title: string;
  links: IDynamicLink[];
}

export class DynamicLinkClient extends BaseClient {
  constructor() {
    super("store/dynamic-link");
  }

  async findBySlug(slug: string) {
    return this.get<IDynamicLinkGroup>(`/${slug}`);
  }
}
