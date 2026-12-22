// Everything you are likely to edit lives in this file.
// Leave a link as '' and its button stays hidden.

export const profile = {
  firstName: 'Abdulkadir',
  fullName: 'Abdulkadir Mohamed Abdi',
  linkedin: 'https://www.linkedin.com/in/abdulkadir-mohamed-abdi-297095387',
  github: 'https://github.com/Abdulkadir-252',
  email: '',
}

export const workday = { start: 9, end: 18, timeZone: 'Europe/Istanbul' }

export const projects = [
  {
    id: 'booking',
    name: 'Tarak Berber',
    summary: 'Appointment booking for a two-chair barbershop, in Turkish and English.',
    points: [
      'Longer services block every time they would run into, so two bookings can never overlap.',
      'Availability is checked again when you confirm, in case another tab took the slot.',
      'Customers can move or cancel a booking, and the owner gets daily totals, breaks, search and a spreadsheet export.',
    ],
    tools: 'React, JavaScript, CSS, Vitest',
    image: './booking.jpg',
    alt: 'Booking page with services, barbers and days to choose from, next to a summary of the appointment.',
    demo: 'https://abdulkadir-252.github.io/tarak-berber/',
    code: 'https://github.com/Abdulkadir-252/tarak-berber',
  },
  {
    id: 'dashboard',
    name: 'Sky and Lira',
    summary: 'Live weather for any city, and what the lira is worth against 13 currencies.',
    points: [
      'City search, forecasts, air quality and exchange rates come from public APIs, with loading, error and retry states.',
      'The charts are hand-built SVG and can be read with a mouse, a finger or the arrow keys.',
      'The page turns to night when it is night in the city you are looking at.',
    ],
    tools: 'React, JavaScript, SVG, REST APIs, Vitest',
    image: './dashboard.jpg',
    alt: 'Weather dashboard with the current temperature, a 24-hour chart and the week ahead.',
    demo: 'https://abdulkadir-252.github.io/sky-and-lira/',
    code: 'https://github.com/Abdulkadir-252/sky-and-lira',
  },
]

export const moreProjects = [
  {
    name: 'Heal Talk',
    summary: 'An online therapy platform with booking, live chat and video sessions. It began as a five-person university project that I led, and I later rebuilt it on my own.',
    tools: 'Next.js, TypeScript, Socket.io, PostgreSQL',
    demo: 'https://heal-talk.onrender.com',
    code: 'https://github.com/Abdulkadir-252/heal-talk',
  },
  {
    name: 'RelayDesk',
    summary: 'A helpdesk where customer emails become tickets, and agents reply from one dashboard.',
    tools: 'TypeScript, Fastify, PostgreSQL',
    demo: 'https://relaydesk-ujeg.onrender.com',
    code: 'https://github.com/Abdulkadir-252/relaydesk',
  },
  {
    name: 'Slotwise',
    summary: 'Booking and invoicing for service businesses, with double-booking blocked by the database itself.',
    tools: 'TypeScript, Fastify, PostgreSQL',
    demo: 'https://slotwise-vyxz.onrender.com',
    code: 'https://github.com/Abdulkadir-252/slotwise',
  },
  {
    name: 'DevKit',
    summary: 'Everyday developer tools that run entirely in the browser, so nothing you paste is sent anywhere.',
    tools: 'TypeScript',
    demo: 'https://abdulkadir-252.github.io/devkit/',
    code: 'https://github.com/Abdulkadir-252/devkit',
  },
]

export const skills = [
  { group: 'Front end', items: 'JavaScript, React, TypeScript, Next.js, HTML, CSS' },
  { group: 'Back end', items: 'Node.js, Fastify, PostgreSQL, REST APIs' },
  { group: 'Ways of working', items: 'Git, automated tests, GitHub Actions, accessible and responsive pages' },
  { group: 'Languages I speak', items: 'Somali, English, Turkish, Arabic' },
]
