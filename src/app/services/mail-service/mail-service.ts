import { Injectable } from '@angular/core';

declare const WEB3FORMS_ACCESS_KEY: string;

@Injectable({
  providedIn: 'root',
})
export class MailService {
  private readonly accessKey = WEB3FORMS_ACCESS_KEY;

  sendEmail(formData: FormData): Promise<Response> {
    if (!this.accessKey.trim()) {
      return Promise.reject(new Error('Web3Forms access key is not configured.'));
    }

    formData.set('access_key', this.accessKey.trim());
    return fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData,
    });
  }
}
