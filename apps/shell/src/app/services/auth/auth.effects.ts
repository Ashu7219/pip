import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, map, mergeMap, of, tap } from 'rxjs';
import * as AuthActions from './auth.actions';
import { User } from '../../models/user.model';

@Injectable()
export class AuthEffects {
  private baseUrl = 'http://localhost:3333';

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      mergeMap(({ email, password }) =>
        this.http.get<User[]>(`${this.baseUrl}/users?email=${email}&password=${password}`).pipe(
          map(users => {
            const user = users[0];
            if (!user) throw new Error('Invalid credentials');
            return AuthActions.loginSuccess({ user });
          }),
          catchError(err =>
            of(AuthActions.loginFailure({ error: err.message || 'Login failed' }))
          )
        )
      )
    )
  );

  register$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.register),
      mergeMap(({ payload }) =>
        this.http.post<User>(`${this.baseUrl}/users`, payload).pipe(
          map(user => AuthActions.registerSuccess({ user })),
          catchError(err =>
            of(AuthActions.loginFailure({ error: err.message || 'Registration failed' }))
          )
        )
      )
    )
  );

  logout$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.logout),
        tap(() => this.router.navigateByUrl('/login'))
      ),
    { dispatch: false }
  );

  constructor(private actions$: Actions, private http: HttpClient, private router: Router) {}
}