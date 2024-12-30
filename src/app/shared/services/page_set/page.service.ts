// src/app/page.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PageService {
  private currentPageSource = new BehaviorSubject<string>('defaultPage');
  currentPage$ = this.currentPageSource.asObservable();

  setCurrentPage(pageName: string) {
    this.currentPageSource.next(pageName);
  }
}
