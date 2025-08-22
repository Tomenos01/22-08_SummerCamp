
import { Routes } from '@angular/router';
import { LibroListComponent } from './libro-list/libro-list.component';
import { LibroDetailComponent } from './libro-detail/libro-detail.component';

export const routes: Routes = [
	{ path: '', component: LibroListComponent },
	{ path: 'libro/:id', component: LibroDetailComponent }
];
