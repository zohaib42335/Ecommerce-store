import { Component, inject } from '@angular/core';
import { Validators, FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth-service';
import { form } from '@angular/forms/signals';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
   private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  loading = false;
error = '';
  form = this.fb.group({
email: ['', [Validators.required, Validators.email]],
password: ['', [Validators.required, Validators.minLength(6)]]
});

  




login() {
  if (this.form.invalid) return;


this.loading = true;
this.error = '';


this.auth.login(this.form.value as { username: string; password: string })
.subscribe({
next: () => {
this.loading = false;
this.router.navigate(['/']);
},
error: () => {
this.loading = false;
this.error = 'Invalid username or password';
}
});
}


}
