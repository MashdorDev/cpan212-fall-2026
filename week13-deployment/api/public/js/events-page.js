// The list on http://localhost:4000/. This code used to sit inside a <script> tag in index.html.
// helmet's Content Security Policy blocks scripts written inside the page, so it lives in this file now.
const status = document.querySelector('#status');
const list = document.querySelector('#events');

const dateFormat = new Intl.DateTimeFormat('en-CA', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'America/Toronto',
});

try {
  const res = await fetch('/api/events');
  if (!res.ok) {
    throw new Error('The API answered ' + res.status);
  }
  const body = await res.json();

  for (const event of body.data) {
    const item = document.createElement('li');
    const title = document.createElement('strong');
    const meta = document.createElement('div');
    // textContent (not innerHTML) so a title like "<script>" shows as text instead of running.
    title.textContent = event.title;
    meta.className = 'meta';
    meta.textContent = dateFormat.format(new Date(event.startsAt)) + ' | ' + event.location + ' | ' + event.category;
    item.append(title, meta);
    list.append(item);
  }
  // The API sends one page at a time, so data.length can be smaller than total.
  status.textContent = 'Showing ' + body.data.length + ' of ' + body.total + ' events';
} catch (error) {
  status.textContent = 'Could not load events: ' + error.message;
}
