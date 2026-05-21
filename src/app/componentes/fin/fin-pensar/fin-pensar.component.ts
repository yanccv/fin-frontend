import { Component, OnInit } from '@angular/core';
import { PensarCard } from '@interfaces/pensar-card/pensar-card';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { MatDialog } from '@angular/material/dialog';
import { AgendarComponent } from '@pages/perfil-profesional/agendar/agendar.component';

@Component({
  selector: 'app-fin-pensar',
  templateUrl: './fin-pensar.component.html',
  styleUrls: ['./fin-pensar.component.scss']
})
export class FinPensarComponent implements OnInit {

  constructor(private _dialog : MatDialog) { }

  ngOnInit(): void {
  }


  getCards() : PensarCard[] {
    return [
      {
        title: 'Identificación de necesidades del cliente',
        icon: 'bi-people-fill',
        body: 'Comprendemos tus necesidades y analizamos las mejores opciones para ofrecerte soluciones efectivas.'
      },      {
        title: 'Planificación y establecimiento De objetivos',
        icon: 'bi-lightbulb',
        body: 'Establecemos objetivos claros y medibles para tu negocio, diseñando un plan estratégico adaptado a tus necesidades.'
      },{
        title: 'Gestión De Proyectos',
        icon: 'bi-tag',
        body: 'Aseguramos una gestión integral de tus proyectos, coordinando y supervisando cada etapa para asegurar los mejores resultados.'
      },{
        title: 'Desarrollo De Soluciones',
        icon: 'bi-graph-up-arrow',
        body: 'Desarrollamos soluciones personalizadas y efectivas para tu negocio, utilizando las últimas tecnologías y herramientas.'
      },{
        title: 'Agende Una Cita Con Nuestro Equipo',
        icon: 'bi-microsoft-teams',
        body: 'Contáctanos para agendar una cita y descubrir cómo podemos ayudarte a alcanzar tus objetivos de negocio de manera efectiva y eficiente. Estamos aquí para apoyarte en todo lo que necesites'
      }
    ];
  }

  cita() {
    const dialogRef = this._dialog.open(AgendarComponent, {
        width: '750px',
        //data: <any> []
    });
    dialogRef.afterClosed().subscribe(res => {
        // if (typeof res !== 'undefined') {
        // this.formacion = res;
        // this.estudios.data = this.formacion;
        // }
    });
}
}
