import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private theme = new BehaviorSubject<string>('light'); // Default to light theme
  theme$ = this.theme.asObservable();

  constructor() {}

  setTheme(theme: string) {
    this.theme.next(theme);
  }

  getCurrentTheme() {
    return this.theme.value;
  }}
