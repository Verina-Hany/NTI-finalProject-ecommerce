import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { ApiRes, ContactMsg, Faq, PageContent, Social } from '../models';

@Injectable({ providedIn: 'root' })
export class ContentService {
  private http = inject(HttpClient);
  private url = environment.apiUrl + '/content';

  getFaqs() { return this.http.get<ApiRes<Faq[]>>(this.url + '/faq'); }
  addFaq(body: { question: string; answer: string }) { return this.http.post(this.url + '/faq', body); }
  updateFaq(id: string, body: { question: string; answer: string }) { return this.http.put(this.url + '/faq/' + id, body); }
  deleteFaq(id: string) { return this.http.delete(this.url + '/faq/' + id); }

  getPage(slug: string) { return this.http.get<ApiRes<PageContent>>(this.url + '/page/' + slug); }
  savePage(slug: string, body: { title: string; content: string }) { return this.http.put(this.url + '/page/' + slug, body); }

  getSocial() { return this.http.get<ApiRes<Social>>(this.url + '/social'); }
  saveSocial(body: Social) { return this.http.put(this.url + '/social', body); }

  sendMessage(body: { name: string; email: string; message: string }) {
    return this.http.post<ApiRes<ContactMsg>>(environment.apiUrl + '/contact', body);
  }
}
