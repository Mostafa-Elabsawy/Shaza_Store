import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.component.html',
})
export class AboutComponent {
  readonly storyImage =
    'https://lh3.googleusercontent.com/aida/ALJJyrCUW-4c3Uzj8rWuy_Yz197Xnh-egAEArdN2SrHFI4OhnqrRnQpOQNr5mucOp83h37pzGo0gi9iIF_hA5WyiBfLcx1AwpMGbzW2K2geiOlIzcGagcfmYGozrNJ6sgFaroAiLijO8wt5dKmqPay9TNCzUlBKyvD5NRxRDvH-pJoC5q81X08hMJTHRddqOb1UtyGFP88lnFHfw6lBJSjuEKGQFvo1wPCoLPs_uGkHAQxIQ7JUme10';

  readonly closingImage =
    'https://lh3.googleusercontent.com/aida/ALJJyrCXR_s3asnwviTq9sbjwVQ1sm6edynpOxyw_9f-yeMtZJZv82eojlWuUlsLYk1Eatv2Mu0zxVKcyetBUAbaWRWwEPo5K161vNTEJt4kRUt0fyMdEstNdwoaGMVQtxIJcm-yH3hAZRdmtp9TEyzt_TVPew_kERcBHwaDS58WFZacyqhbsdXA763xRpa_c2NCPFciSqylbkNI4BhxLCnt4uSQoyLehaGfFIQVehjx_K7403-Oka4';

  readonly principles = [
    {
      number: '01',
      title: 'Identity',
      quote: 'Fragrance is a personal expression, an invisible signature that leaves a lasting impression.',
    },
    {
      number: '02',
      title: 'Quality',
      quote: 'Every detail matters, from the character of each fragrance to the experience of wearing it.',
    },
    {
      number: '03',
      title: 'Elegance',
      quote: 'True sophistication is timeless, subtle, and never needs to demand attention.',
    },
  ];
}