import { createReducer, on } from '@ngrx/store';
import * as AuthActions from './auth.actions';
import { User } from '../../models/user.model';

export interface AuthState {
  user: User | null;
  error: string | null;
  loading: boolean;
}

const rawUser = localStorage.getItem('tb_user');

export const initialState: AuthState = {
  user: rawUser ? JSON.parse(rawUser) : null,
  error: null,
  loading: false,
};

export const authReducer = createReducer(
  initialState,
  
  on(AuthActions.login, AuthActions.register, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(AuthActions.loginSuccess, AuthActions.registerSuccess, (state, { user }) => {
    localStorage.setItem('tb_user', JSON.stringify(user));
    return {
      ...state,
      user,
      error: null,
      loading: false,
    };
  }),

  on(AuthActions.loginFailure, AuthActions.registerFailure, (state, { error }) => ({
    ...state,
    error,
    loading: false,
  })),

  on(AuthActions.logout, () => {
    localStorage.removeItem('tb_user');
    return {
      user: null,
      error: null,
      loading: false,
    };
  })
);