import { Component } from '@angular/core';
import { DataService} from "../../services/data.service"; // Zaimportuj model
import {Post} from '../../models/post';


@Component({
  selector: 'shop-add-item',
  templateUrl: './shop-add-item.component.html',
  styleUrls: ['./shop-add-item.component.css']
})
export class ShopAddItemComponent {
  constructor(private service: DataService) {}

  // Definiujemy obiekt na podstawie interfejsu Post
  post: Post = {
    title: '',
    text: '',
    price: 0, // Inicjalizujemy jako liczba
    details: '',
    image: ''
  };

  addPost() {
    // Jeśli w formularzu price zbiera się jako string, wymuszamy konwersję
    const dataToSend: Post = {
      ...this.post,
      price: Number(this.post.price)
    };

    this.service.addPost(dataToSend).subscribe(
      response => {
        console.log('Post został dodany:', response);
        this.resetForm(); // Dobra praktyka: wyczyść formularz po sukcesie
      },
      error => {
        console.error('Błąd podczas dodawania posta:', error);
      }
    );
  }

  resetForm() {
    this.post = { title: '', text: '', price: 0, details: '', image: '' };
  }
}

