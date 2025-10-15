import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AuthState } from './auth.reducer';

export const selectAuthState = createFeatureSelector<AuthState>('auth');

export const selectUser = createSelector(selectAuthState, (state) => state.user);
export const isAuthenticated = createSelector(selectUser, (user) => !!user);
export const selectAuthError = createSelector(selectAuthState, (state) => state.error);
export const selectLoading = createSelector(selectAuthState, (state) => state.loading);