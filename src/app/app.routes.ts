import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';


import { TableElementsComponent } from './pages/table-elements/table-elements.component';
import { TablePluginsComponent } from './pages/table-plugins/table-plugins.component';
import { PlaceholderComponent } from './pages/placeholder/placeholder.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AnalyticsComponent } from './pages/analytics/analytics.component';

import { EmailInboxComponent } from './pages/Email/email-inbox/email-inbox.component';

export const routes: Routes = [
	{
		path: '',
		component: LayoutComponent,
		children: [
			{ path: '', redirectTo: 'dashboard', pathMatch: 'full' },
			{ path: 'dashboard', component: DashboardComponent },
			{ path: 'table-plugins', component: TablePluginsComponent },
			{ path: 'analytics', component: AnalyticsComponent, data: { title: 'Analytics', subtitle: 'Analytics insights page.' } },
			{ path: 'table-elements', component: TableElementsComponent, data: { title: 'Table Elements', subtitle: 'Table elements page.' } },
			{ path: 'widgets', component: PlaceholderComponent, data: { title: 'Widgets', subtitle: 'Widgets page.' } },
			{ path: 'ui-kits', component: PlaceholderComponent, data: { title: 'UI Kits', subtitle: 'UI kits page.' } },
			{ path: 'forms', component: PlaceholderComponent, data: { title: 'Forms', subtitle: 'Forms page.' } },
			{ path: 'profile', component: PlaceholderComponent, data: { title: 'Profile', subtitle: 'User profile page.' } },
			{ path: 'landing', component: PlaceholderComponent, data: { title: 'Landing Page', subtitle: 'Landing page.' } },
			{ path: 'email-inbox', component: EmailInboxComponent, data: { title: 'Email Inbox', subtitle: 'Email inbox page.' } }
		]
	}
];
