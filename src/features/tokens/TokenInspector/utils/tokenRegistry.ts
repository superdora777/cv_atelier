import tokenRegistry from '@styles/tokens.registry.json';
import type { TokenRecord, TokenRegistry, TokenVariantMap } from '../types';

const registry = tokenRegistry as TokenRegistry;

const isTokenArray = (
  value: TokenRegistry[keyof TokenRegistry],
): value is TokenRegistry['primitives'] => {
  return Array.isArray(value);
};

export const flattenRegistry = (): TokenRecord[] => {
  const result: TokenRecord[] = [];

  Object.entries(registry).forEach(([groupName, groupValue]) => {
    if (isTokenArray(groupValue)) {
      groupValue.forEach((token) => {
        result.push({ group: groupName, name: token.name, value: token.value });
      });
      return;
    }

    Object.entries(groupValue as TokenVariantMap).forEach(([variant, tokens]) => {
      tokens.forEach((token) => {
        result.push({ group: `${groupName}:${variant}`, name: token.name, value: token.value });
      });
    });
  });

  return result;
};

export const filterTokens = (tokens: TokenRecord[], query: string): TokenRecord[] => {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return tokens;
  }

  return tokens.filter(
    (token) =>
      token.name.toLowerCase().includes(normalizedQuery) ||
      token.value.toLowerCase().includes(normalizedQuery) ||
      token.group.toLowerCase().includes(normalizedQuery),
  );
};
