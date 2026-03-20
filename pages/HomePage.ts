import { Page } from "@playwright/test";
import { text } from "node:stream/consumers";

export class HomePage {
    constructor(private page: Page) {}
  
    async goto() {
      await this.page.goto('/');
    }
  
    // async fillBooking() {
    //   await this.page.fill('input[name="firstname"]', 'Pooja');
    //   await this.page.fill('input[name="lastname"]', 'Bankar');
    //   await this.page.fill('input[name="email"]', 'poojabankar052@gmail.com');
    //   await this.page.fill('input[name="phone"]', '1234567890');
    // }

  }