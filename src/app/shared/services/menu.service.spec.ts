import { TestBed } from '@angular/core/testing';
import { MenuService, MenuItem } from './menu.service';

describe('MenuService', () => {
  let service: MenuService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [MenuService]
    });
    service = TestBed.inject(MenuService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should have initial menu items', () => {
    const items = service.menuItems();
    expect(items.length).toBeGreaterThan(0);
  });

  it('should add a new menu item', () => {
    const initialCount = service.menuItems().length;
    const newItem: MenuItem = {
      id: 'test',
      label: 'Test',
      route: '/test'
    };

    service.addMenuItem(newItem);
    
    expect(service.menuItems().length).toBe(initialCount + 1);
    expect(service.menuItems()).toContainEqual(newItem);
  });

  it('should remove a menu item by id', () => {
    const itemToRemove = service.menuItems()[0];
    const initialCount = service.menuItems().length;

    service.removeMenuItem(itemToRemove.id);

    expect(service.menuItems().length).toBe(initialCount - 1);
    expect(service.menuItems().find(item => item.id === itemToRemove.id)).toBeUndefined();
  });
});
