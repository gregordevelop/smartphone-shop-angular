import { Component, Input } from '@angular/core';

@Component({
  selector: 'shop-item',
  templateUrl: './shop-item.component.html',
  styleUrls: ['./shop-item.component.css']
})
export class ShopItemComponent {
  @Input() title: string = '';
  @Input() image: string = '';
  @Input() text: string = '';
  @Input() price: number = 0; // Upewnij się, że to number!
  @Input() details: string = '';
  @Input() id: string = '';
}

