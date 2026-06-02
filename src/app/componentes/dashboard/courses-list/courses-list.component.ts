// Class Base
import { Component, AfterViewInit, OnInit, ViewChild, inject } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';

// Interfaces
import { PublishSession } from '@interfaces/session/publish-session';
import { DetailsSession } from '@interfaces/session/details-session';

// Servicios
import { SessionsService } from '@servicios/sessions.service';
import { CoursesEditComponent } from '../courses-edit/courses-edit.component';

// Components
// import { EditCoursesComponent } from '../edit-courses/edit-courses.component'

@Component({
  selector: 'app-list-courses',
  templateUrl: './courses-list.component.html',
})
export class CoursesListComponent implements OnInit, AfterViewInit {
  private _sessionService = inject(SessionsService);
  _dialog = inject(MatDialog);

  displayedColumns: string[] = ['id', 'name', 'category', 'access_start_date', 'access_end_date', 'actionxs'];
  public publishSession!: MatTableDataSource<PublishSession>;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    this._sessionService.publish().subscribe( ({data}) => {
      this.publishSession = new MatTableDataSource(data as PublishSession[]) ;
      if (this.paginator) {
        this.publishSession.paginator = this.paginator;
      }
      if (this.sort) {
        this.publishSession.sort = this.sort;
      }
      this.publishSession.filterPredicate = (data: PublishSession, filter: string) => {
        return data.session['name']!.toLowerCase().includes(filter.toLowerCase());
      };
    });
  }

  ngAfterViewInit(): void {
    if (this.publishSession) {
      this.publishSession.paginator = this.paginator;
      this.publishSession.sort = this.sort;
    }
  }

  applyFilter(event: Event){
    const filterValue = (event.target as HTMLInputElement).value;
    this.publishSession.filter= filterValue.trim().toLowerCase();
    if (this.publishSession.paginator) {
      this.publishSession.paginator.firstPage();
    }
  }

  editCourse(idSession: number) {
    this._sessionService.details(idSession).subscribe( ({data}) => {
      const dialogRef = this._dialog.open(CoursesEditComponent, {
        width: '750px',
        data: data as DetailsSession[]
      });
      dialogRef.afterClosed().subscribe(res => {
        console.log('Respuesta del Cierre list-courses', res);
      });
    });
    console.log(idSession);

  }

}
