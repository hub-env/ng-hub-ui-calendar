> [!IMPORTANT]
> **This repository has moved.** The code of `ng-hub-ui-calendar` lives in [`hub-ui`](https://github.com/hub-env/hub-ui/tree/main/projects/calendar), with the other Hub UI packages. Issues and pull requests go there. The npm package is the same.

# ng-hub-ui-calendar

[Español](./README.es.md) | **English**

[![npm version](https://img.shields.io/npm/v/ng-hub-ui-calendar.svg)](https://www.npmjs.com/package/ng-hub-ui-calendar)
[![license](https://img.shields.io/npm/l/ng-hub-ui-calendar.svg)](https://github.com/hub-env/ng-hub-ui-calendar/blob/main/LICENSE)

> **⚠️ CRITICAL (MAJOR RELEASE):** Version 21.0.0 introduces architectural breaking changes via an SCSS refactor prefixing internal variables to standard (`--hub-calendar-*`). Please read the [BREAKING_CHANGES.md](./BREAKING_CHANGES.md) file before upgrading.

A powerful, flexible calendar component for Angular applications with multiple views, native drag-and-drop event rescheduling, custom templates, and full internationalization support.

## Documentation and Live Examples

This package is part of [Hub UI](https://hubui.dev/en/), a collection of Angular component libraries for standalone apps.

- Docs: https://hubui.dev/en/calendar/overview/
- Live examples: https://hubui.dev/en/calendar/examples/
- Hub UI: https://hubui.dev/en/
- Hub UI on GitHub (issues, roadmap and contributing): https://github.com/hub-env/hub-ui

## 🧩 Library Family `ng-hub-ui`

This library is part of the **Hub UI** ecosystem:

- [**ng-hub-ui-accordion**](https://www.npmjs.com/package/ng-hub-ui-accordion) (deprecated — use ng-hub-ui-panels)
- [**ng-hub-ui-action-sheet**](https://www.npmjs.com/package/ng-hub-ui-action-sheet)
- [**ng-hub-ui-avatar**](https://www.npmjs.com/package/ng-hub-ui-avatar)
- [**ng-hub-ui-board**](https://www.npmjs.com/package/ng-hub-ui-board)
- [**ng-hub-ui-breadcrumbs**](https://www.npmjs.com/package/ng-hub-ui-breadcrumbs)
- [**ng-hub-ui-calendar**](https://www.npmjs.com/package/ng-hub-ui-calendar) ← You are here
- [**ng-hub-ui-dropdown**](https://www.npmjs.com/package/ng-hub-ui-dropdown)
- [**ng-hub-ui-ds**](https://www.npmjs.com/package/ng-hub-ui-ds)
- [**ng-hub-ui-forms**](https://www.npmjs.com/package/ng-hub-ui-forms)
- [**ng-hub-ui-history**](https://www.npmjs.com/package/ng-hub-ui-history)
- [**ng-hub-ui-milestones**](https://www.npmjs.com/package/ng-hub-ui-milestones)
- [**ng-hub-ui-modal**](https://www.npmjs.com/package/ng-hub-ui-modal)
- [**ng-hub-ui-nav**](https://www.npmjs.com/package/ng-hub-ui-nav)
- [**ng-hub-ui-paginable**](https://www.npmjs.com/package/ng-hub-ui-paginable)
- [**ng-hub-ui-panels**](https://www.npmjs.com/package/ng-hub-ui-panels)
- [**ng-hub-ui-portal**](https://www.npmjs.com/package/ng-hub-ui-portal)
- [**ng-hub-ui-skeleton**](https://www.npmjs.com/package/ng-hub-ui-skeleton)
- [**ng-hub-ui-sortable**](https://www.npmjs.com/package/ng-hub-ui-sortable)
- [**ng-hub-ui-spreadsheet**](https://www.npmjs.com/package/ng-hub-ui-spreadsheet)
- [**ng-hub-ui-stepper**](https://www.npmjs.com/package/ng-hub-ui-stepper)
- [**ng-hub-ui-utils**](https://www.npmjs.com/package/ng-hub-ui-utils)

## 📑 Table of Contents

- [ng-hub-ui-calendar](#ng-hub-ui-calendar)
    - [🧩 Library Family `ng-hub-ui`](#-library-family-ng-hub-ui)
    - [📑 Table of Contents](#-table-of-contents)
    - [✨ Features](#-features)
    - [📦 Installation](#-installation)
    - [🚀 Quick Start](#-quick-start)
    - [📚 Examples](#-examples)
        - [Basic Calendar](#basic-calendar)
        - [View Types](#view-types)
        - [Custom Templates](#custom-templates)
        - [Drag and Drop](#drag-and-drop)
        - [Configuration](#configuration)
        - [Internationalization](#internationalization)
        - [Event Handling](#event-handling)
    - [📖 API Reference](#-api-reference)
        - [Inputs](#inputs)
        - [The compact mini-month](#the-compact-mini-month)
        - [Outputs](#outputs)
        - [Interfaces](#interfaces)
    - [♿ Accessibility](#-accessibility)
    - [🎨 Styling](#-styling)
    - [📞 Support \& License](#-support--license)

## ✨ Features

- **Multiple View Types**: Month, Week, Day, and Year views
- **Compact mini-month**: `compact` draws a whole month in about 250px — no toolbar, locale-derived day initials, and a dot on every day that holds events
- **Week Numbers**: optional leading column in month view (`config.showWeekNumbers`), numbered from the configured first day of the week
- **All-Day Events**: `allDay` events get a labelled strip of their own above the week and day hour grids; in month view the contrast is inverted instead — timed events show their start time behind a coloured dot, all-day ones keep the filled bar
- **Timed Events on the Hour Grid**: in week and day views a timed event occupies the band its own clock gives it — the top follows `start`, the height follows the duration — and events that overlap share the column in equal side-by-side bands
- **Native Drag & Drop**: Reschedule events by dragging to different days
- **Custom Templates**: Full control over event and day cell rendering
- **Internationalization**: Built-in English and Spanish, extensible for any language
- **CSS Variables**: Complete styling customization via CSS custom properties
- **TypeScript**: Full type definitions with CalendarViewType enum
- **Standalone Components**: Works with modern Angular's standalone architecture
- **Accessible**: WAI-ARIA month grid with full keyboard navigation and labelled controls
- **Overflow tooltip**: events that clip their title with an ellipsis reveal the full text on hover (hub-ui tooltip by default, swappable with `provideHubTooltip`; requires `ng-hub-ui-utils >= 22.6.0` + `@use 'ng-hub-ui-utils/styles/tooltip';`)
- **Lightweight**: No external dependencies (native HTML5 drag-and-drop)

## 📦 Installation

```bash
npm install ng-hub-ui-calendar ng-hub-ui-utils
```

`ng-hub-ui-ds` is an **optional** peer dependency (`>=22.14.1`). Install it to give the calendar the shared `--hub-sys-*` token palette and dark mode; without it every token read falls back to the built-in default and the calendar renders unchanged.

## 🚀 Quick Start

```typescript
import { Component, signal } from '@angular/core';
import { HubCalendarComponent, CalendarDay, CalendarEvent, CalendarViewType } from 'ng-hub-ui-calendar';

@Component({
	selector: 'app-calendar-demo',
	standalone: true,
	imports: [HubCalendarComponent],
	template: `
		<hub-calendar [events]="events()" [view]="view()" (eventClick)="onEventClick($event)" (dayClick)="onDayClick($event)">
		</hub-calendar>
	`
})
export class CalendarDemoComponent {
	view = signal<CalendarViewType>(CalendarViewType.MONTH);

	events = signal<CalendarEvent[]>([
		{
			id: '1',
			title: 'Team Meeting',
			start: new Date(),
			end: new Date(Date.now() + 2 * 60 * 60 * 1000)
		}
	]);

	onEventClick(event: CalendarEvent): void {
		console.log('Event clicked:', event);
	}

	onDayClick(day: CalendarDay): void {
		console.log('Day clicked:', day);
	}
}
```

## 📚 Examples

### Basic Calendar

```typescript
import { HubCalendarComponent, CalendarEvent } from 'ng-hub-ui-calendar';

@Component({
	standalone: true,
	imports: [HubCalendarComponent],
	template: `<hub-calendar [events]="events()"></hub-calendar>`
})
export class BasicCalendarComponent {
	events = signal<CalendarEvent[]>([
		{ id: '1', title: 'Meeting', start: new Date() },
		{ id: '2', title: 'Lunch', start: new Date(), allDay: true }
	]);
}
```

### View Types

```typescript
import { CalendarViewType } from 'ng-hub-ui-calendar';

@Component({
	template: `
		<hub-calendar [events]="events()" [view]="currentView()" (viewChange)="currentView.set($event)"> </hub-calendar>

		<div class="controls">
			<button (click)="currentView.set(CalendarViewType.MONTH)">Month</button>
			<button (click)="currentView.set(CalendarViewType.WEEK)">Week</button>
			<button (click)="currentView.set(CalendarViewType.DAY)">Day</button>
			<button (click)="currentView.set(CalendarViewType.YEAR)">Year</button>
		</div>
	`
})
export class ViewTypesComponent {
	CalendarViewType = CalendarViewType;
	currentView = signal<CalendarViewType>(CalendarViewType.MONTH);
}
```

### Custom Templates

```typescript
import {
	HubCalendarComponent,
	HubCalendarEventTemplateDirective,
	HubCalendarDayCellTemplateDirective
} from 'ng-hub-ui-calendar';

@Component({
	standalone: true,
	imports: [HubCalendarComponent, HubCalendarEventTemplateDirective, HubCalendarDayCellTemplateDirective],
	template: `
		<hub-calendar [events]="events()">
			<!-- Custom Event Template -->
			<ng-template eventTpt let-event="event">
				<div class="custom-event" [class.important]="event.data?.important">
					<span class="icon">{{ event.data?.important ? '⭐' : '📅' }}</span>
					<span>{{ event.title }}</span>
				</div>
			</ng-template>

			<!-- Custom Day Cell Template -->
			<ng-template dayCellTpt let-day="day">
				<div class="custom-day">
					<span class="day-number">{{ day.date | date: 'd' }}</span>
					@if (day.events.length > 0) {
						<span class="badge">{{ day.events.length }}</span>
					}
				</div>
			</ng-template>
		</hub-calendar>
	`
})
export class CustomTemplatesComponent {
	events = signal<CalendarEvent<{ important: boolean }>[]>([
		{ id: '1', title: 'VIP Meeting', start: new Date(), data: { important: true } },
		{ id: '2', title: 'Regular Task', start: new Date(), data: { important: false } }
	]);
}
```

### Drag and Drop

```typescript
@Component({
	template: `
		<hub-calendar [events]="events()" [config]="{ dragAndDropEnabled: true }" (eventDrop)="onEventDrop($event)">
		</hub-calendar>
	`
})
export class DragDropComponent {
	events = signal<CalendarEvent[]>([{ id: '1', title: 'Movable Event', start: new Date() }]);

	onEventDrop(event: { event: CalendarEvent; newDate: Date; previousDate: Date }): void {
		console.log(`Moved "${event.event.title}" from ${event.previousDate} to ${event.newDate}`);

		// Update the event in your data
		this.events.update((events) => events.map((e) => (e.id === event.event.id ? { ...e, start: event.newDate } : e)));
	}
}
```

### Configuration

```typescript
import { CalendarConfig, CalendarViewType } from 'ng-hub-ui-calendar';

@Component({
	template: ` <hub-calendar [events]="events()" [config]="calendarConfig"> </hub-calendar> `
})
export class ConfigurationComponent {
	calendarConfig: CalendarConfig = {
		weekStartsOn: 1, // Monday
		showWeekNumbers: true,
		dayStartHour: 8,
		dayEndHour: 18,
		availableViews: [CalendarViewType.MONTH, CalendarViewType.WEEK, CalendarViewType.DAY],
		dragAndDropEnabled: true
	};
}
```

### Internationalization

```typescript
// Using built-in translations
@Component({
	template: ` <hub-calendar [events]="events()" [locale]="'es'"> </hub-calendar> `
})
export class I18nComponent {}

// With HubTranslationService
// Add calendar translations to your i18n files under HUBUI.CALENDAR:
// {
//   "HUBUI": {
//     "CALENDAR": {
//       "weekdays": ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
//       "weekdaysFull": ["Sunday", "Monday", ...],
//       "months": ["January", "February", ...],
//       "monthsShort": ["Jan", "Feb", ...],
//       "today": "Today",
//       "previous": "Previous",
//       "next": "Next",
//       "month": "Month", "week": "Week", "day": "Day", "year": "Year",
//       "allDay": "All day",
//       "weekAbbr": "Wk",
//       "weekNumberLabel": "Week {count}",
//       "moreEvents": "+{count} more",
//       "eventCount": "{count} events"
//     }
//   }
// }
```

#### Transloco and ngx-translate

Calendar reads its dictionary from `HubTranslationService`, looking under `HUBUI.CALENDAR.*` first and falling back to the legacy top-level `calendar.*` branch (since 22.6.0). Prefer `HUBUI.CALENDAR.*`: it keeps the calendar from reserving a top-level `calendar` key in your application dictionary. Configure `provideHubTranslationAdapter()` once in `app.config.ts` with the complete active dictionary, then bind the active language to `locale`. Calendar redraws when that provider emits.

```typescript
// The adapter source emits { HUBUI: { CALENDAR: { ... } } } whenever the external language changes.
// A dictionary still shaped as { calendar: { ... } } keeps working as the fallback.
// Also update [locale] with the active language code.
```

### Event Handling

```typescript
@Component({
	template: `
		<hub-calendar
			[events]="events()"
			[(view)]="currentView"
			[(selectedDate)]="selectedDate"
			(eventClick)="onEventClick($event)"
			(dayClick)="onDayClick($event)"
			(eventDrop)="onEventDrop($event)"
			(viewChange)="onViewChange($event)"
			(dateChange)="onDateChange($event)"
		>
		</hub-calendar>
	`
})
export class EventHandlingComponent {
	currentView = signal<CalendarViewType>(CalendarViewType.MONTH);
	selectedDate = signal<Date>(new Date());

	onEventClick(event: CalendarEvent): void {
		// Open event details modal
	}

	onDayClick(day: CalendarDay): void {
		// Create new event on this day
	}

	onEventDrop(data: { event: CalendarEvent; newDate: Date; previousDate: Date }): void {
		// Update event date in backend
	}

	onViewChange(view: CalendarViewType): void {
		// Track view analytics
	}

	onDateChange(date: Date): void {
		// Load events for new date range
	}
}
```

## 📖 API Reference

### Inputs

| Input                     | Type                                                               | Default                                  | Description                                                                                                                                                                                                                                                                  |
| ------------------------- | ------------------------------------------------------------------ | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `events`                  | `CalendarEvent[]`                                                  | `[]`                                     | Events to display on the calendar                                                                                                                                                                                                                                            |
| `view`                    | `CalendarViewType`                                                 | `MONTH`                                  | Current view type (two-way bindable)                                                                                                                                                                                                                                         |
| `selectedDate`            | `Date`                                                             | `new Date()`                             | Selected/focused date (two-way bindable)                                                                                                                                                                                                                                     |
| `config`                  | `CalendarConfig`                                                   | `{}`                                     | Configuration options                                                                                                                                                                                                                                                        |
| `eventClass`              | `string \| Function`                                               | -                                        | CSS class(es) for events                                                                                                                                                                                                                                                     |
| `weekStartsOn`            | `0-6`                                                              | `config.weekStartsOn`                    | Day week starts on (0=Sunday); overrides `config.weekStartsOn` when set                                                                                                                                                                                                      |
| `locale`                  | `string`                                                           | `'en'`                                   | Language code for translations                                                                                                                                                                                                                                               |
| `headingLevel`            | `1 \| 2 \| 3 \| 4 \| 5 \| 6`                                       | -                                        | Heading level announced for the title; the titles inside the views take the next one. Unset, the title is an `h2`                                                                                                                                                            |
| `variant`                 | `string`                                                           | `'primary'`                              | Semantic accent: `primary` / `secondary` / `success` / `danger` / `warning` / `info` / `neutral` / `light` / `dark`, or any `--hub-sys-color-*` name                                                                                                                         |
| `height`                  | `number \| string`                                                 | -                                        | Height of the calendar: a number in pixels, any CSS length, or `auto` to grow instead of scrolling. Unset, it fills its container                                                                                                                                            |
| `compact`                 | `boolean`                                                          | `false`                                  | Mini-month: no toolbar, locale initials as weekday headers, a dot instead of chips, the whole month in about 250px                                                                                                                                                           |
| `displayFormat`           | `Intl.DateTimeFormatOptions \| string \| ((date: Date) => string)` | -                                        | How the header title writes the month and year. The year view keeps its year                                                                                                                                                                                                 |
| `timeDisplayFormat`       | `Intl.DateTimeFormatOptions`                                       | `{ hour: 'numeric', minute: '2-digit' }` | Clock used in the chip and day tooltips, composed with `hourFormat`                                                                                                                                                                                                          |
| `eventTimeFormat`         | `Intl.DateTimeFormatOptions \| string \| ((date: Date) => string)` | -                                        | Hour a month chip prints; unset it keeps the abbreviation (`9 AM`)                                                                                                                                                                                                           |
| `slotLabelFormat`         | `Intl.DateTimeFormatOptions \| string \| ((date: Date) => string)` | -                                        | Labels down the hour ruler of the week and day views                                                                                                                                                                                                                         |
| `hourFormat`              | `'12' \| '24'`                                                     | -                                        | Forces the clock everywhere; unset, the locale decides                                                                                                                                                                                                                       |
| `weekdayFormat`           | `'short' \| 'narrow' \| 'long'`                                    | `'short'`                                | Width of the weekday column headers                                                                                                                                                                                                                                          |
| `monthFormat`             | `'short' \| 'long'`                                                | `'long'`                                 | How the month is written in the header and on the year cards                                                                                                                                                                                                                 |
| `yearLayout`              | `'cards' \| 'days'`                                                | `'cards'`                                | Year view: month cards with an event count, or mini-months with every day and up to 3 event dots                                                                                                                                                                             |
| `rangeStart` / `rangeEnd` | `Date \| null`                                                     | `null`                                   | Days outside this window are disabled in the `'days'` year layout, and the year view draws from the month holding `rangeStart` to the one holding `rangeEnd` (max 24). One bound gives twelve months from it or ending at it; none gives the calendar year of `selectedDate` |
| `navigation`              | `boolean`                                                          | `true`                                   | Draws the previous / today / next buttons; turn it off when the consumer picks the period                                                                                                                                                                                    |
| `yearDayClass`            | `(day: CalendarDay) => string \| null`                             | -                                        | Extra classes per day cell in the `'days'` year layout; the cell reads `--hub-calendar-year-day-bg` / `-fg`                                                                                                                                                                  |

### Year view by days

`yearLayout="days"` turns the year view into a grid of mini-months. Each day shows up to three dots,
one per event covering it (multi-day events count on every day). A dot takes the event's
`cssClass` / `eventClass` and is painted with `--hub-calendar-event-bg`, so a class can colour it
(or draw it hollow). Days carry an accessible label and a native tooltip with the event titles.
A click, `Enter` or `Space` emits `dayClick` and `dayActivate`; the view does not drill into the
month. `rangeStart` and `rangeEnd` set the span, so a school year is two dates; the header names it
(`2026–2027`) when it crosses years, and the days of the first and last month that the period does
not cover are disabled. Without a range, previous / next move the plain year.

Two custom properties shape a dot from a consumer class without fighting the library's own rule:
`--hub-calendar-year-dot-bg` (fill) and `--hub-calendar-year-dot-ring` (a `box-shadow`, e.g.
`inset 0 0 0 1px currentColor`). A transparent fill plus a ring gives a hollow dot.

```html
<hub-calendar
	view="year"
	yearLayout="days"
	[selectedDate]="schoolYearStart"
	[events]="closures()"
	[rangeStart]="schoolYear.start"
	[rangeEnd]="schoolYear.end"
	(dayActivate)="openMenu($event.day, $event.element)"
/>
```

```css
.closure {
	--hub-calendar-event-bg: #dc3545;
}
.holiday {
	--hub-calendar-event-bg: #198754;
}
```

### Sizing the calendar

`[height]` is the supported way to give a calendar a size, and it exists because the CSS route is a
trap. Sizing it from a stylesheet needs an element selector on `hub-calendar`; a scoped one of those
outranks the component's own `:host` rule, and the `display: block` that so naturally travels beside
a height unstacks the flex column the internal scrolling is built on — the hour grid then grows to
its full day instead of scrolling inside the calendar.

```html
<hub-calendar [events]="events()" [height]="600" />
<!-- any CSS length works, and `auto` grows to the content and scrolls nothing -->
<hub-calendar [events]="events()" height="auto" />
<hub-calendar [events]="events()" [height]="'60vh'" />
```

With a height set, the scrolling lands where it should: on the hour grid in the week and day views,
with the day headers and the all-day strip staying put, and on the grid in the month view, under a
weekday row pinned to the top of it. Left unset, the calendar fills its container exactly as before.

To size every calendar in an application at once, set `--hub-calendar-height` on `:root`; a `[height]`
on one instance still wins.

### The compact mini-month

A height alone does not make a calendar fit. A day cell asks for 80px and a week row for 100px
whatever the calendar is told, so six rows cost six hundred pixels before a single date is drawn —
which is why a calendar given 260px in a dashboard card showed the first week and scrolled the rest,
with the toolbar spending half of what was left.

`compact` is the variant that fits. It takes the toolbar away, drops both floors, narrows the weekday
headers to the locale's own initials and swaps the event chips for a dot, because a cell that size has
room for a number and nothing else. The month caption stays: it is the one thing a month grid cannot
be read without.

```html
<hub-calendar compact [events]="deadlines()" [height]="250" />
```

The grid is six rows in every month, as it always was, so it never jumps by a row as the month is
paged. Navigation stays yours — the arrows are gone, but `previous()`, `next()` and `goToToday()` are
public methods, so your own chrome can drive them:

```html
<button type="button" (click)="cal.previous()">‹</button>
<hub-calendar #cal compact [events]="deadlines()" [(selectedDate)]="month" />
<button type="button" (click)="cal.next()">›</button>
```

The day initials come from `Intl`, not from slicing a translated name: Spanish gives **M** for both
Martes and Miércoles that way, and the language's own answer is **M** and **X**. An explicit
`weekdayFormat` still wins — the narrowing is a default, not an override.

A day that holds events carries a dot, read off the same `events` input the chips read, so changing
the list re-marks the month. The dot is hidden from assistive technology; the count is appended to the
cell's own accessible name instead, where it can be read as words.

`compact` is a variant, not a replacement: leave it unset and every pixel of the calendar is where it
has always been.

### A narrow calendar stacks its header

The header lays out as three tracks — navigation, title, view switcher — with the two extremes sharing
the free space equally, so the month is centred on the calendar itself rather than on the gap its
neighbours happen to leave. Below **48rem of calendar width** the three no longer fit on one row, and
the header stacks: the title takes a row of its own, still centred, and the two button groups take the
next one. That row wraps in turn, so a four-view switcher that will not fit beside the navigation drops
below it instead of past the calendar's edge, and a button shortens its own label before anything is cut
off. The month and the year are never clipped and never split.

The threshold is the **calendar's** width, not the window's — asked with a CSS container query, because
this component is often placed in a column far narrower than the viewport. That is why the calendar
declares itself an inline-size container: it takes its width from its container exactly as it always
has, so if you place it somewhere that sizes to its contents rather than giving it a width, give it one.

### Date and time formats

Every date and time the calendar writes is an option, and **every default is what the calendar has
always drawn** — nothing changes until you ask it to.

The vocabulary is deliberately `<hub-datepicker>`'s: the same names, the same types, and the same
resolution order (instance input → application-wide config → built-in default), so a consumer of
both never learns two names for one idea. Each format is stated the three ways the datepicker
accepts: `Intl` options, an Angular date pattern, or a function.

| Axis                | What it writes                                                           |
| ------------------- | ------------------------------------------------------------------------ |
| `displayFormat`     | the header title; the year view, whose title names a year, is left alone |
| `timeDisplayFormat` | the clock inside the chip and day tooltips                               |
| `eventTimeFormat`   | the hour a month-view chip prints in front of a timed event              |
| `slotLabelFormat`   | the labels down the hour ruler of the week and day views                 |
| `weekdayFormat`     | the weekday column headers                                               |
| `monthFormat`       | the month in the header title and on the year view's cards               |
| `hourFormat`        | 12- or 24-hour, for **every** clock above at once                        |

```html
<hub-calendar
	[events]="events()"
	hourFormat="24"
	slotLabelFormat="HH:mm"
	[displayFormat]="{ year: 'numeric', month: 'long' }"
	weekdayFormat="narrow"
/>
```

`hourFormat` left unset means _whatever the reader's language says_ — the same meaning it carries in
the datepicker, and the answer to whether a tooltip reads `9:00` or `9:00 AM`.

Two of the datepicker's axes are absent on purpose. `parse` and `valueFormat` describe text coming in
and going out, and this component speaks `Date` at every edge: `CalendarEvent.start` and `end` are
`Date`, and `eventClick`, `dayClick`, `eventDrop`, `dateChange`, `view` and `selectedDate` all emit
`Date` or objects carrying one. There is nothing to parse and nothing to serialize. `rangeSeparator`
is absent for the same reason — the calendar never writes a range as text.

A month chip abbreviates a whole hour to `9 AM` by default and the tooltips spell it out. That is not
an inconsistency to be settled: the cell is a hundred-odd pixels wide and the hour shares it with a
dot and a title, while a tooltip line has all the room it needs. `eventTimeFormat` changes the first
without touching the second.

Accessible names stay out of it: the month grid's label and the weekday column names are spelled out
whatever `monthFormat` and `weekdayFormat` say, because an abbreviation saves room on screen and a
name read aloud has none to save.

### Global configuration

State the formats once and every calendar in the application inherits them — the counterpart of
`provideHubForms()` for `<hub-datepicker>`, with the same shape:

```ts
bootstrapApplication(App, {
	providers: [provideHubCalendar({ formats: { hourFormat: '24', weekdayFormat: 'narrow' } })]
});
```

An instance that says otherwise still wins, and axes you do not name keep their built-in defaults.
Nothing has to be bootstrapped for the library to work: `HUB_CALENDAR_CONFIG` falls back to those
defaults on its own.

The same call sets the heading level of every calendar title. Use one more than the heading the
calendars sit under, or `[headingLevel]` on a single one. It changes what a screen reader announces,
never how the title looks, and the caption of a `compact` calendar is never a heading:

```ts
provideHubCalendar({ headingLevel: 3 });
```

> `provideHubCalendar()` is application-wide **presentation**; the `config` input is one calendar's
> **behaviour** — which views its switcher offers, where its hour ruler starts, whether it draws week
> numbers. They are different questions and stay separate.

### Outputs

| Output               | Type                                         | Description                                                                                                   |
| -------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `eventClick`         | `CalendarEvent`                              | Emitted when an event is clicked                                                                              |
| `dayClick`           | `CalendarDay`                                | Emitted when a day cell is clicked                                                                            |
| `dayActivate`        | `{ day: CalendarDay, element: HTMLElement }` | Emitted when a day of the `'days'` year layout is activated; carries the cell so a menu can be anchored to it |
| `eventDrop`          | `{ event, newDate, previousDate }`           | Emitted when an event is dropped on another day                                                               |
| `viewChange`         | `CalendarViewType`                           | Emitted when the view type changes — the `[(view)]` half of `model`                                           |
| `selectedDateChange` | `Date`                                       | Emitted when the selected day changes — the `[(selectedDate)]` half                                           |
| `dateChange`         | `Date`                                       | Emitted when navigation changes the displayed period                                                          |

### Templates

| Directive       | Context           | Replaces                                                                                                                                                                                                          |
| --------------- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `eventTpt`      | `{ event }`       | The event chip                                                                                                                                                                                                    |
| `dayCellTpt`    | `{ day }`         | The whole month-view day cell                                                                                                                                                                                     |
| `emptyStateTpt` | `{ range, view }` | Nothing: it is drawn centred over the view when the visible period holds no events, and the days stay clickable around it. `range` is `{ start, end }`, the first and last date on screen. Not drawn by `compact` |

### Interfaces

```typescript
interface CalendarEvent<T = any> {
	id?: number | string;
	title: string;
	description?: string;
	start: Date;
	end?: Date;
	allDay?: boolean;
	cssClass?: string | ((event: CalendarEvent<T>) => string);
	data?: T;
}

interface CalendarDay<T = any> {
	date: Date;
	events: CalendarEvent<T>[];
	isToday: boolean;
	isCurrentMonth: boolean;
	isWeekend: boolean;
	isSelected?: boolean;
}

// Geometry of one timed event on the week/day hour grid, as returned by
// getTimedEventPlacements(day). offset/span are in hours from the top of the ruler,
// left/right in percent of the day column.
interface CalendarEventPlacement<T = any> {
	event: CalendarEvent<T>;
	offset: number;
	span: number;
	left: number;
	right: number;
}

interface CalendarWeek<T = any> {
	days: CalendarDay<T>[];
	weekNumber?: number; // always filled in; config.showWeekNumbers only decides whether it is drawn
}

// Shape of every entry of the calendar's public `months` signal (year view).
interface CalendarMonth {
	date: Date;
	name: string;
	shortName: string; // from the monthsShort dictionary entry
	eventCount: number;
}

enum CalendarViewType {
	MONTH = 'month',
	WEEK = 'week',
	DAY = 'day',
	YEAR = 'year'
}

interface CalendarConfig {
	weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
	showWeekNumbers?: boolean;
	dayStartHour?: number;
	dayEndHour?: number;
	availableViews?: CalendarViewType[];
	dragAndDropEnabled?: boolean;
}
```

## ♿ Accessibility

- **ARIA month grid**: the month view is a labelled `role="grid"` (accessible name = the visible month/year, localized) with `role="row"` / `role="columnheader"` / `role="gridcell"` semantics, `aria-selected` on the selected day, `aria-current="date"` on today and a localized full-date `aria-label` per cell.
- **Compact cells say what the dot shows**: the event marker is `aria-hidden`, so a compact day appends its localized event count to the cell's own accessible name — the only route that survives linearization.
- **Roving tabindex — selection follows focus**: the selected day is the single tabbable cell, so moving focus with the keyboard also moves the selection, matching the header prev/next navigation model.
- **Keyboard navigation**: Arrow keys move by day/week, `Home`/`End` jump to the start/end of the week, `PageUp`/`PageDown` move to the same day in the previous/next month (clamped to the target month, emitting `dateChange`), and `Enter`/`Space` activate the day exactly like a click (`dayClick`).
- **Real controls**: event chips (month/week/day views) and year-view month cards are keyboard-activatable buttons (`role="button"`, `tabindex="0"`, `Enter`/`Space`); the icon-only prev/next header buttons carry localized `aria-label`s and the view switcher exposes `aria-pressed`.
- **Week numbers**: each week-number cell is a `role="rowheader"` announced as "Week 27" (localized), because the bare number alone says nothing about what it counts; the column header carries the full word as its `aria-label`.
- **All-day events**: an all-day chip appends the localized "all day" label to its accessible name. A sighted reader gets the distinction from the strip the chip sits in, or from the absence of an hour in front of it, and neither survives linearization.
- **Pointer-only drag and drop**: rescheduling events by drag-and-drop currently has no keyboard equivalent.

## 🎨 Styling

Full CSS variable catalog:

- [`./docs/css-variables-reference.md`](./docs/css-variables-reference.md)

### Where to write the override

**Anywhere above the calendar.** Every `--hub-calendar-*` token is read where it is painted, as
`var(--token, <default>)`, and none is declared on the `<hub-calendar>` element — so a value set on
`:root`, on a wrapper, on `hub-calendar` or on `.hub-calendar` all reach the grid, and the closest one
wins as CSS normally decides. Before 22.7.0 the family was declared on the host, and a declaration on
an element beats anything inherited from an ancestor: the rules below were printed here and did
nothing. See `BREAKING_CHANGES.md`.

The exception is `variant`, which declares `--hub-calendar-accent` on the element on purpose — asking
for a variant is an instruction about that one calendar. It is wrapped in `:where()`, so a rule of
yours that targets the calendar more precisely still wins.

### Semantic Accent

The `variant` input re-bases a single accent token, `--hub-calendar-accent`, which drives the today / selected day, the active view button and the event chips. The nine built-in values (`primary` / `secondary` / `success` / `danger` / `warning` / `info` / `neutral` / `light` / `dark`) map to the design-system color families through the library stylesheet, so a rule of your own can re-point any of them; any other string is read inline as `--hub-sys-color-<variant>`.

```html
<hub-calendar variant="success" [events]="events()"></hub-calendar>
```

Two accent tokens back this behaviour:

| Variable                       | Default                                                                                  | Description                              |
| ------------------------------ | ---------------------------------------------------------------------------------------- | ---------------------------------------- |
| `--hub-calendar-accent`        | `var(--hub-sys-color-primary, #0d6efd)`                                                  | Base accent (active button, event chips) |
| `--hub-calendar-accent-subtle` | `color-mix(in oklch, var(--hub-calendar-accent) 12%, var(--hub-sys-surface-page, #fff))` | Subtle accent (selected day background)  |

### `hub-calendar-theme()` Sass Mixin

Theme a calendar in a single include. Every parameter is optional and defaults to `null`, so only the ones you pass are emitted as `--hub-calendar-*` overrides. Token-based, with no Bootstrap dependency.

```scss
@use 'ng-hub-ui-calendar/styles/mixins/calendar-theme' as *;

.planner {
	@include hub-calendar-theme($accent: var(--hub-sys-color-info), $day-min-height: 110px, $event-border-radius: 999px);
}
```

Framework-agnostic customization example:

```scss
hub-calendar {
	--hub-calendar-bg: #ffffff;
	--hub-calendar-border-color: #d0d7de;
	--hub-calendar-btn-active-bg: #0d6efd;
	--hub-calendar-event-bg: #2563eb;
}
```

Bootstrap integration example (optional):

```scss
hub-calendar {
	--hub-calendar-bg: var(--bs-body-bg);
	--hub-calendar-color: var(--bs-body-color);
	--hub-calendar-border-color: var(--bs-border-color);
	--hub-calendar-btn-active-bg: var(--bs-primary);
}
```

## 💼 Commercial support

These libraries are maintained by [Carlos Morcillo Fernández](https://www.carlosmorcillo.com), a freelance frontend architect working with teams that build and maintain Angular applications.

If your team depends on Hub-UI and needs more than an issue thread can solve, that is my day job: architecture audits, design systems, Angular migrations and team mentoring. For projects that also need design and a full team, I run them through [Frog Hub](https://froghub.es), my development studio.

Have a look at [the services](https://www.carlosmorcillo.com/en/services/) or [tell me about your project](https://www.carlosmorcillo.com/en/contact/).

## 📞 Support & License

- **Issues**: [GitHub Issues](https://github.com/hub-env/hub-ui/issues)
- **Author**: [Carlos Morcillo Fernández](https://www.carlosmorcillo.com)
- **License**: MIT

---

Made with ❤️ by the Hub UI team
