import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaymentGatewayComponent } from './payment-gateway/payment-gateway.component';
import {
  trigger,
  transition,
  style,
  animate,
  state
} from '@angular/animations';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule,PaymentGatewayComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],

animations: [
  trigger('slideLeft', [
    state('visible', style({ transform: 'translateX(0)', opacity: 1, scale: 1 })),
    state('hidden', style({ transform: 'translateX(-150px) scale(0.8)', opacity: 0 })),
    transition('visible => hidden', animate('700ms ease-in-out'))
  ]),
  trigger('slideRight', [
    state('visible', style({ transform: 'translateX(0)', opacity: 1, scale: 1 })),
    state('hidden', style({ transform: 'translateX(150px) scale(0.8)', opacity: 0 })),
    transition('visible => hidden', animate('700ms ease-in-out'))
  ])
  
]
})

export class AppComponent {
  showLogo = true;
  animateSplit = false;
  animationState='visible'

    ngOnInit() {
  setTimeout(() => {
    this.animationState = 'hidden';
    setTimeout(() => {
      this.showLogo = false;
    }, 700); // match animation duration
  }, 1200);
}

}

