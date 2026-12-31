import { Component, inject } from '@angular/core';
import { addIcons } from 'ionicons';
import { chevronBack, chevronForward, shieldCheckmarkOutline } from 'ionicons/icons';
import { AnunciosService } from '../services/anuncios.service';
import {
  ANO_MAXIMO,
  ANO_MINIMO,
  Celebracao,
  calcularDatasReligiosas,
  diasEntre,
  hojeUtc,
  proximaCelebracao
} from '../services/pascoa';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false
})
export class HomePage {
  private anuncios = inject(AnunciosService);

  readonly anoMinimo = ANO_MINIMO;
  readonly anoMaximo = ANO_MAXIMO;
  readonly precisaOpcoesPrivacidade$ = this.anuncios.precisaOpcoesPrivacidade$;

  hoje = hojeUtc();
  proxima = proximaCelebracao(this.hoje);
  /** Abre no ano da próxima celebração: em dezembro, já mostra o ano seguinte. */
  ano = this.proxima.data.getUTCFullYear();
  celebracoes = calcularDatasReligiosas(this.ano);

  constructor() {
    addIcons({ chevronBack, chevronForward, shieldCheckmarkOutline });
  }

  /** O app pode ficar dias em segundo plano: recalcula o "hoje" ao voltar à tela. */
  ionViewWillEnter() {
    this.atualizarHoje();
  }

  ionViewDidEnter() {
    this.anuncios.mostrarBanner();
  }

  atualizarHoje() {
    this.hoje = hojeUtc();
    this.proxima = proximaCelebracao(this.hoje);
  }

  mudarAno(ano: number) {
    this.ano = Math.min(ANO_MAXIMO, Math.max(ANO_MINIMO, ano));
    this.celebracoes = calcularDatasReligiosas(this.ano);
  }

  /** Ano digitado: se não for um ano válido, volta a mostrar o atual. */
  digitarAno(campo: HTMLInputElement) {
    const ano = Number(campo.value);
    if (Number.isInteger(ano) && ano >= ANO_MINIMO && ano <= ANO_MAXIMO) {
      this.mudarAno(ano);
    }
    campo.value = String(this.ano);
    campo.blur();
  }

  irParaProxima() {
    this.mudarAno(this.proxima.data.getUTCFullYear());
  }

  ehProxima(c: Celebracao): boolean {
    return c.data.getTime() === this.proxima.data.getTime();
  }

  passou(c: Celebracao): boolean {
    return c.data < this.hoje;
  }

  quantoFalta(c: Celebracao): string {
    const dias = diasEntre(this.hoje, c.data);
    if (dias === 0) {
      return 'é hoje';
    }
    return dias === 1 ? 'é amanhã' : `faltam ${dias} dias`;
  }

  abrirOpcoesPrivacidade() {
    this.anuncios.abrirOpcoesPrivacidade();
  }
}
