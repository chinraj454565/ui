export interface IStorefrontSettings {
  branding?: {
    name?: string | null;
    logo_url?: string | null;
    favicon_url?: string | null;
  };
  contact?: {
    email?: string | null;
    phone?: string | null;
  };
  additionalProperty?: Record<string, unknown>;
  [group: string]: unknown;
}

export type IStorefrontSettingsGroup = Record<string, unknown>;

export interface IStorefrontSettingValue<T = unknown> {
  value: T | null;
}
