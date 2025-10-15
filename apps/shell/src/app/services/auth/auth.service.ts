import { Injectable, computed, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';
import * as AuthActions from './auth.actions';
import * as AuthSelectors from './auth.selectors';
import { User } from '../../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly store = inject(Store);

  readonly user = toSignal(this.store.select(AuthSelectors.selectUser), {
    initialValue: null
  });

  readonly isAuthenticated = computed(() => !!this.user());

  readonly loading = toSignal(this.store.select(AuthSelectors.selectLoading), {
    initialValue: false,
  });

  readonly error = toSignal(this.store.select(AuthSelectors.selectAuthError), {
    initialValue: null,
  });

  login(email: string, password: string) {
    this.store.dispatch(AuthActions.login({ email, password }));
  }

  register(payload: Partial<User>) {
    this.store.dispatch(AuthActions.register({ payload }));
  }

  logout() {
    this.store.dispatch(AuthActions.logout());
  }

  hasRole(role: string): boolean {
    const u = this.user();
    return !!u && u.role === role;
  }
}