import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appCloseNav]',
})
export class CloseNavDirective {
  @HostListener('click')
  onClick() {
    const nav = document.getElementById('nav');
    if (nav?.classList.contains('show')) {
      const bsCollapse = new (window as any).bootstrap.Collapse(nav, { toggle: false });
      bsCollapse.hide();
    }
  }
}