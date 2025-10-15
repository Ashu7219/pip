import { Component, effect, signal, inject, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';

@Component({
  selector: 'auth-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.scss'],
})
export class Register {
  private auth = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  loading: WritableSignal<boolean> = signal(false);
  error: WritableSignal<string | null> = signal(null);

  form = this.fb.group({
    name: new FormControl<string>(''),
    email: new FormControl<string>(''),
    password: new FormControl<string>(''),
    role: new FormControl<'passenger' | 'admin' | 'owner'>('passenger'),
  });

  constructor() {

    effect(() => {
      const user = this.auth.user();
      if (user) {
        this.loading.set(false);
        this.router.navigateByUrl('/');
      }
    });
  }

  submit() {
    this.error.set(null);
    this.loading.set(true);

    const raw = this.form.value;
    const payload = {
      name: raw.name ?? undefined,
      email: raw.email ?? undefined,
      password: raw.password ?? undefined,
      role: raw.role ?? undefined,
    };
    this.auth.register(payload);
  }
}