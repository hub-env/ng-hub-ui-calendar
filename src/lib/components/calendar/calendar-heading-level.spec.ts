import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CalendarViewType } from '../../models/calendar-view';
import { provideHubCalendar } from '../../services/calendar-config';
import { HubCalendarComponent } from './calendar.component';

describe('hub-calendar heading level', () => {
	function setup(inputs: Record<string, unknown> = {}, providers: unknown[] = []): ComponentFixture<HubCalendarComponent> {
		TestBed.configureTestingModule({ imports: [HubCalendarComponent], providers: providers as never[] });
		const fixture = TestBed.createComponent(HubCalendarComponent);
		fixture.componentRef.setInput('selectedDate', new Date(2026, 6, 15));
		for (const [name, value] of Object.entries(inputs)) {
			fixture.componentRef.setInput(name, value);
		}
		fixture.detectChanges();
		return fixture;
	}

	const attribute = (fixture: ComponentFixture<HubCalendarComponent>, selector: string, name: string) =>
		(fixture.nativeElement as HTMLElement).querySelector(selector)!.getAttribute(name);

	const TITLE = '.hub-calendar__title';
	const DAY_TITLE = '.hub-calendar__day-view-header h3';

	it('leaves the native levels alone when nobody sets one', () => {
		const fixture = setup({ view: CalendarViewType.DAY });

		expect(attribute(fixture, TITLE, 'aria-level')).toBeNull();
		expect(attribute(fixture, DAY_TITLE, 'aria-level')).toBeNull();
	});

	it('moves the title and, one below it, the title of the day view', () => {
		const fixture = setup({ view: CalendarViewType.DAY, headingLevel: 4 });

		expect(attribute(fixture, TITLE, 'aria-level')).toBe('4');
		expect(attribute(fixture, DAY_TITLE, 'aria-level')).toBe('5');
	});

	it('moves the month titles of the year view and never goes past level 6', () => {
		const fixture = setup({ view: CalendarViewType.YEAR, yearLayout: 'days', headingLevel: 6 });

		expect(attribute(fixture, '.hub-calendar__year-month-title', 'aria-level')).toBe('6');
	});

	it('takes the application default, and the input over it', () => {
		const fixture = setup({}, [provideHubCalendar({ headingLevel: 3 })]);
		expect(attribute(fixture, TITLE, 'aria-level')).toBe('3');

		fixture.componentRef.setInput('headingLevel', 5);
		fixture.detectChanges();
		expect(attribute(fixture, TITLE, 'aria-level')).toBe('5');
	});

	it('does not announce the compact caption as a heading, and still announces its changes', () => {
		const fixture = setup({ compact: true, headingLevel: 4 });

		expect(attribute(fixture, TITLE, 'role')).toBe('presentation');
		expect(attribute(fixture, TITLE, 'aria-level')).toBeNull();
		// A global ARIA attribute on the h2 itself would make browsers ignore the role.
		expect(attribute(fixture, TITLE, 'aria-live')).toBeNull();
		expect(attribute(fixture, `${TITLE} > span`, 'aria-live')).toBe('polite');
	});
});
