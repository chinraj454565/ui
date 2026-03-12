import { BaseClient } from "./templates/BaseClient";

export class DynamicProductGroupsClient extends BaseClient {
  constructor() {
    super("store/dynamic-product-listing/group");
  }

  async findBySlug(slug: string) {
    return this.get(`/${slug}`);
  }
}