import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, tap } from 'rxjs';
import { User } from '../models/user';
import { ApiService } from './api-service';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private user$ = new BehaviorSubject<User | null>(null);
  private http = inject(HttpClient);


userState$ = this.user$.asObservable();


login(credentials: { username: string; password: string }) {
  return this.http.post<{ token: string }>(
    `${environment.apiUrl}/auth/login`,
    credentials
  ).pipe(
    tap(res => localStorage.setItem('token', res.token))
  );
}


isLoggedIn(): boolean {
return !!this.user$.value;
}


logout() {
this.user$.next(null);
}


constructor(private api: ApiService) {}
  
}
