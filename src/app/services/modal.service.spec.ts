import { ModalService } from './modal.service';

describe('ModalService', () => {
  it('tracks the active overlay and clears it when closed', () => {
    const service = new ModalService();

    expect(service.activeOverlay()).toBeNull();

    service.openNotifications();
    expect(service.activeOverlay()).toBe('notifications');

    service.openProfile();
    expect(service.activeOverlay()).toBe('profile');

    service.close();
    expect(service.activeOverlay()).toBeNull();
  });
});
