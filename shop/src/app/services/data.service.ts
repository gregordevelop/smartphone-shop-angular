import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from "rxjs";
import {map} from 'rxjs/operators';
import {Post} from '../models/post';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  private url = 'http://localhost:3001/api/posts'; // Uproszczony URL bazowy

  constructor(private http: HttpClient) {}

  // Zwraca listę postów jako obiekty Post
  getAll(): Observable<Post[]> {
    return this.http.get<Post[]>(this.url).pipe(
      map(posts => posts.map(post => ({
        ...post,
        price: typeof post.price === 'string' ? parseFloat(post.price) : post.price
      })))
    );
  }

  // Pobieranie pojedynczego posta po ID
  getById(id: string): Observable<Post> {
    return this.http.get<Post>(`${this.url}/${id}`);
  }

  // Dodawanie nowego posta
  addPost(post: Post): Observable<Post> {
    return this.http.post<Post>(this.url, post);
  }

  // Usuwanie posta
  deleteById(id: string): Observable<any> {
    return this.http.delete(`${this.url}/${id}`);
  }
}
