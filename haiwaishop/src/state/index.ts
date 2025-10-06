/**
 * @file This file defines the global application state using Zustand.
 * It serves as the central store for shared data, such as user authentication status,
 * shopping cart contents, and more.
 */

import {create} from 'zustand';
import {IUser} from '../models';

/**
 * Defines the shape of the authentication store, including its state and actions.
 */
interface IAuthStore {
  user: IUser | null;
  isAuthenticated: boolean;
  login: (user: IUser) => void;
  logout: () => void;
}

/**
 * The Zustand store for managing user authentication.
 * It provides state (`user`, `isAuthenticated`) and actions (`login`, `logout`)
 * that can be accessed from any component in the application.
 */
export const useAuthStore = create<IAuthStore>(set => ({
  user: null,
  isAuthenticated: false,
  login: (user: IUser) => set({user, isAuthenticated: true}),
  logout: () => set({user: null, isAuthenticated: false}),
}));

// You can define other stores here as the application grows (e.g., useCartStore).