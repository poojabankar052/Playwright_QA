import { Page, expect } from '@playwright/test';

export class AdminPage {
  constructor(private page: Page) {}

  // Locators
  usernameInput = '#username';
  passwordInput = '#password';
  loginButton = 'button:has-text("Login")';
  logoutButton = 'button:has-text("Logout")';

  roomNameInput = '#roomName';
  bedsInput = '#beds';
  priceInput = '#roomPrice';
  createRoomButton = 'button:has-text("Create")';

  // Actions

  async goto() {
    await this.page.goto('/admin');
  }

  async login(username: string, password: string) {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }

  async verifyLoginSuccess() {
    await expect(this.page).toHaveURL(/admin/);
  }

  async verifyLoginFailure() {
    await expect(this.page.locator('text=Invalid')).toBeVisible();
  }

  async logout() {
    await this.page.click(this.logoutButton);
  }

  async createRoom() {
    await this.page.fill(this.roomNameInput, 'Test Room');
    await this.page.fill(this.bedsInput, '2');
    await this.page.fill(this.priceInput, '1000');

    await this.page.click(this.createRoomButton);
  }
}