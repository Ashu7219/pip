import { Component, effect, signal, WritableSignal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';

@Component({
  selector: 'auth-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private fb = inject(FormBuilder);

  loading: WritableSignal<boolean> = signal(false);
  error: WritableSignal<string | null> = signal(null);

  form = this.fb.group({
    email: [''],
    password: [''],
  });

  private returnUrl = '/home';

  constructor() {
    const q = this.route.snapshot.queryParamMap.get('returnUrl');
    if (q) this.returnUrl = q;

    effect(() => {
      const user = this.auth.user();
      if (user) {
        this.loading.set(false);
        this.router.navigateByUrl(this.returnUrl);
      }
    });
  }

  submit() {
    this.error.set(null);
    this.loading.set(true);

    const email = this.form.value.email ?? '';
    const password = this.form.value.password ?? '';

    this.auth.login(email, password);
  }
}