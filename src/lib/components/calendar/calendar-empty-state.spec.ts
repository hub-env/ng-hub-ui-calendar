import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HubCalendarEmptyStateTemplateDirective } from '../../directives/empty-state-template.directive';
import { CalendarEvent } from '../../models/calendar-event';
import { CalendarViewType } from '../../models/calendar-view';
import { HubCalendarComponent } from './calendar.component';

/** Wednesday, July 15, 2026: a week of Mon 13 to Sun 19 when weeks start on Monday. */
const baseDate = new Date(2026, 6, 15);

@Component({
	standalone: true,
	imports: [HubCalendarComponent, HubCalendarEmptyStateTemplateDirective],
	template: `
		<hub-calendar [events]="events()" [(view)]="view" [selectedDate]="date" [compact]="compact()" [weekStartsOn]="1">
			@if (withTemplate()) {
				<ng-template emptyStateTpt let-range="range" let-view="view">
					<p
						class="probe"
						[attr.data-view]="view"
						[attr.data-start]="range.start.getDate()"
						[attr.data-end]="range.end.getDate()"
					>
						Nothing here
					</p>
					<button type="button" class="probe-action">Add event</button>
				</ng-template>
			}
		</hub-calendar>
	`
})
class HostComponent {
	readonly events = signal<CalendarEvent[]>([]);
	readonly view = signal<CalendarViewType>(CalendarViewType.MONTH);
	readonly compact = signal(false);
	readonly withTemplate = signal(true);
	date = new Date(baseDate);
}

describe('HubCalendarComponent empty state', () => {
	let fixture: ComponentFixture<HostComponent>;
	let host: HostComponent;

	const root = () => fixture.nativeElement as HTMLElement;
	const probe = () => root().querySelector('.probe') as HTMLElement | null;

	beforeEach(async () => {
		await TestBed.configureTestingModule({ imports: [HostComponent] }).compileComponents();
		fixture = TestBed.createComponent(HostComponent);
		host = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('draws the template over the month grid without removing the days', () => {
		expect(probe()).toBeTruthy();
		expect(root().querySelectorAll('.hub-calendar__day').length).toBe(42);
		expect(probe()?.closest('.hub-calendar__month')).toBeTruthy();
	});

	it('passes the visible range, padding days included, and the view', () => {
		expect(probe()?.dataset['view']).toBe('month');
		// July 2026 on a Monday-first grid runs from Mon 29 June to Sun 9 August.
		expect(probe()?.dataset['start']).toBe('29');
		expect(probe()?.dataset['end']).toBe('9');
	});

	it('is not drawn while the visible period has an event', () => {
		host.events.set([{ id: 1, title: 'Sync', start: new Date(2026, 6, 20, 9) }]);
		fixture.detectChanges();
		expect(probe()).toBeNull();
	});

	it('counts an event on a padding day as visible', () => {
		host.events.set([{ id: 1, title: 'Early', start: new Date(2026, 5, 30, 9) }]);
		fixture.detectChanges();
		expect(probe()).toBeNull();
	});

	it('follows the week: empty week shows it, event inside hides it', () => {
		host.view.set(CalendarViewType.WEEK);
		host.events.set([{ id: 1, title: 'Next week', start: new Date(2026, 6, 20, 9) }]);
		fixture.detectChanges();
		expect(probe()?.dataset['view']).toBe('week');
		expect(probe()?.dataset['start']).toBe('13');
		expect(probe()?.dataset['end']).toBe('19');
		expect(probe()?.closest('.hub-calendar__week-view')).toBeTruthy();

		host.events.set([{ id: 2, title: 'This week', start: new Date(2026, 6, 16, 9) }]);
		fixture.detectChanges();
		expect(probe()).toBeNull();
	});

	it('follows the day', () => {
		host.view.set(CalendarViewType.DAY);
		host.events.set([{ id: 1, title: 'Other day', start: new Date(2026, 6, 16, 9) }]);
		fixture.detectChanges();
		expect(probe()?.dataset['start']).toBe('15');
		expect(probe()?.dataset['end']).toBe('15');

		host.events.set([{ id: 2, title: 'Today', start: new Date(2026, 6, 15, 9) }]);
		fixture.detectChanges();
		expect(probe()).toBeNull();
	});

	it('follows the year, ranging from 1 January to 31 December', () => {
		host.view.set(CalendarViewType.YEAR);
		fixture.detectChanges();
		expect(probe()?.dataset['start']).toBe('1');
		expect(probe()?.dataset['end']).toBe('31');
		expect(probe()?.closest('.hub-calendar__year-view')).toBeTruthy();

		host.events.set([{ id: 1, title: 'Sync', start: new Date(2026, 2, 3, 9) }]);
		fixture.detectChanges();
		expect(probe()).toBeNull();
	});

	it('is not drawn by the compact calendar', () => {
		host.compact.set(true);
		fixture.detectChanges();
		expect(probe()).toBeNull();
	});

	it('draws nothing when no template is provided', () => {
		host.withTemplate.set(false);
		fixture.detectChanges();
		expect(root().querySelector('.hub-calendar__empty-state')).toBeNull();
	});

	it('keeps the consumer content reachable: the action is inside the overlay content', () => {
		const action = root().querySelector('.probe-action') as HTMLElement;
		expect(action.closest('.hub-calendar__empty-state-content')).toBeTruthy();
	});
});
