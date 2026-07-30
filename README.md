# Frontend Mentor - Loopstudios landing page solution

This is a solution to the [Loopstudios landing page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/loopstudios-landing-page-N88J5Onjw).

## Overview

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size.
- See hover states for all interactive elements on the page.

### Screenshot

![](./design/preview.jpg)

### Links

- Solution URL: [https://github.com/Muzdalifah20/room-e-commerce-homepage]
- Live Site URL: [https://muzdalifah20.github.io/room-e-commerce-homepage/]

## My process

### Built with

- Semantic HTML5 markup
- SCSS
- Flexbox
- CSS Grid
- Mobile-first workflow
- Vanilla JavaScript

### What I learned

I improved my understanding of responsive layouts and how to structure reusable SCSS with mixins and breakpoints.

I also debugged a common JavaScript error:

```js
slides.forEach((slide, i) => {
  const isCurrent = i === newCurrent;
  slide.classList.toggle("current", isCurrent);
  slide.hidden = !isCurrent;
  slide.setAttribute("aria-hidden", String(!isCurrent));
});
```

The error `TypeError: slides.forEach is not a function` happened because `slides` was not an array. I fixed it by:

- Using `querySelectorAll` instead of `querySelector` so `slides` is a `NodeList`.
- Or converting an `HTMLCollection` to an array with `Array.from(slides)` before using `forEach`.

This helped me understand how DOM methods return different types and how to safely iterate over them.

### Continued development

In future projects, I want to keep improving:

- Responsive layouts and complex grids.
- SCSS structure and reuse.
- Accessibility, especially focus states and semantic markup.
- Debugging JavaScript errors more efficiently.

### Useful resources

- [Frontend Mentor](https://www.frontendmentor.io) – Great for practicing real-world layouts.
- [Sass Documentation](https://sass-lang.com/documentation/) – Helpful for understanding mixins, breakpoints, and `@extend`.
- [MDN Web Docs – NodeList](https://developer.mozilla.org/en-US/docs/Web/API/NodeList) – Clarified how `querySelectorAll` works.
- [How to fix TypeError: forEach is not a function in JavaScript](https://codedamn.com/news/javascript/how-to-fix-typeerror-foreach-is-not-a-function-in-javascript) – Explained why `forEach` fails on non-array values.

## Author

- Frontend Mentor - [@Muzdalifah20](https://www.frontendmentor.io/profile/Muzdalifah20)
- GitHub - [Muzdalifah-dev](https://github.com/Muzdalifah20)
- Website - [Frontend Mentor | Single-page developer portfolio]

## Acknowledgments

- Thanks to the Frontend Mentor community for the challenge and design.
- Special thanks to my AI assistant (Perplexity) for helping me write and structure this README, debug the `forEach` TypeError, and organize my learnings clearly.
