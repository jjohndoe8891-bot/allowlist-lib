import { Time } from './time';

it.each(['2026-06-30', '2026-12-31'])('formats %s 23:00 in UTC', (day) => {
  expect(Time.fromString(`${day}T23:00:00Z`).shortFormatUTC()).toBe(
    `${day} 23:00:00 (UTC)`,
  );
});
