/**
 * @file This file defines the core TypeScript types and interfaces used throughout the application.
 * Centralizing these models helps ensure data consistency and provides a single source of truth for data structures.
 */

/**
 * Represents a user in the system.
 */
export interface IUser {
  id: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  createdAt: number; // Unix timestamp
}

/**
 * Represents a product in the store catalog.
 * The name and description are objects to support internationalization.
 */
export interface IProduct {
  id: string;
  name: {[languageCode: string]: string};
  description: {[languageCode: string]: string};
  price: number;
  imageUrl: string; // This would likely be an IPFS CID
  stock: number;
  category: string;
}

/**
 * Represents an item within the shopping cart.
 */
export interface ICartItem {
  productId: string;
  quantity: number;
}