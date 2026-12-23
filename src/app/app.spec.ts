import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { CodeEditorService } from './services/code-editor.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the dashboard header and navigation', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('header[app-header]')).not.toBeNull();
    expect(compiled.querySelector('nav[app-navigation-menu]')).not.toBeNull();
  });

  it('should render the header actions together and keep them connected', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const actions = compiled.querySelector('div[app-header-actions][group="toolbar"]');
    expect(actions).not.toBeNull();
    if (!actions) {
      return;
    }

    const buttons = Array.from(actions.querySelectorAll<HTMLButtonElement>('button'));
    expect(buttons.map((button) => button.getAttribute('aria-label'))).toEqual([
      'კოდის რედაქტირება',
      'შეტყობინებების ნახვა',
      'მიმოწერის გახსნა',
      'პროფილის გახსნა',
      'პარამეტრების გახსნა',
    ]);

    buttons[0].click();
    expect(TestBed.inject(CodeEditorService).mode()).toBe('editing');

    const expectedOverlays = ['notifications', 'messages', 'profile', 'settings'] as const;
    for (const [index, overlay] of expectedOverlays.entries()) {
      buttons[index + 1].click();
      expect(app.modalService.activeOverlay()).toBe(overlay);
    }

    const mobileMenuButton = compiled.querySelector<HTMLButtonElement>(
      'div[app-header-actions][group="mobile-menu"] button',
    );
    expect(mobileMenuButton).not.toBeNull();
    mobileMenuButton?.click();
    expect(app.modalService.activeOverlay()).toBe('navigation');
  });

  it('should close an active overlay when Escape is pressed', async () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    app.modalService.openNotifications();
    fixture.detectChanges();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));

    expect(app.modalService.activeOverlay()).toBeNull();
  });
});
