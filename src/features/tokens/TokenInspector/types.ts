export interface RegistryToken {
  name: string;
  value: string;
}

export interface TokenRecord {
  group: string;
  name: string;
  value: string;
}

export type TokenVariantMap = Record<string, RegistryToken[]>;

export interface TokenRegistry {
  primitives: RegistryToken[];
  semantic: RegistryToken[];
  themes: TokenVariantMap;
  density: TokenVariantMap;
  templates: TokenVariantMap;
  accents: TokenVariantMap;
}
