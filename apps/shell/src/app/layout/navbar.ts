import { Component, ElementRef, NgZone, OnDestroy, OnInit, Renderer2 } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CloseNavDirective } from '../close-nav/close-nav';
import { AuthService } from '../services/auth/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, CloseNavDirective],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss']
})
export class Navbar implements OnInit, OnDestroy {
  private removeDocListener: (() => void) | null = null;
  private collapseEl: HTMLElement | null = null;
  user:any;

  constructor(public auth:AuthService, private el: ElementRef<HTMLElement>, private ngZone: NgZone, private renderer: Renderer2) {}

  ngOnInit() {
    this.collapseEl = this.el.nativeElement.querySelector('#nav');

    if (!this.collapseEl) {
      return;
    }

    this.collapseEl.addEventListener('shown.bs.collapse', () => this.onNavShown());
    this.collapseEl.addEventListener('hidden.bs.collapse', () => this.onNavHidden());
  }

  private onNavShown() {
    if (this.removeDocListener) return;

    this.ngZone.runOutsideAngular(() => {
      const handler = (ev: MouseEvent) => {
        const target = ev.target as Node | null;
        const toggler = this.el.nativeElement.querySelector('.navbar-toggler');

        if (this.collapseEl?.contains(target) || toggler?.contains(target)) {
          return;
        }

        this.ngZone.run(() => {
          const bsCollapse = new (window as any).bootstrap.Collapse(this.collapseEl, { toggle: false });
          bsCollapse.hide();
        });
      };

      this.removeDocListener = this.renderer.listen('document', 'click', handler);
    });
  }

  private onNavHidden() {
    if (this.removeDocListener) {
      this.removeDocListener();
      this.removeDocListener = null;
    }
  }

  logout() {this.auth.logout();}

  ngOnDestroy() {
    if (this.removeDocListener) {
      this.removeDocListener();
      this.removeDocListener = null;
    }
    if (this.collapseEl) {
      this.collapseEl.removeEventListener('shown.bs.collapse', () => this.onNavShown());
      this.collapseEl.removeEventListener('hidden.bs.collapse', () => this.onNavHidden());
    }
  }
}