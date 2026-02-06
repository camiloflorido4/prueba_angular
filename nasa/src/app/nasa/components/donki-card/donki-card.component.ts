import { Component, OnInit } from '@angular/core';
import { NasaService } from '../../services/nasa.service';

@Component({
  selector: 'app-donki-card',
  templateUrl: './donki-card.component.html',
  styleUrls: ['./donki-card.component.css']
})
export class DonkiCardComponent implements OnInit {

  constructor(private nasaService: NasaService){

  }

  ngOnInit(): void {
    this.nasaService.fetchCME(20);
  }

  get events() {
    return this.nasaService.cmeEvents;
  }

}
