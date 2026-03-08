# Frontend Mentor - Results summary component solution

This is a solution to the [Results summary component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/results-summary-component-CE_K6s0maV). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Frontend Mentor - Results summary component solution](#frontend-mentor---results-summary-component-solution)
  - [Table of contents](#table-of-contents)
  - [Overview](#overview)
    - [The challenge](#the-challenge)
    - [Screenshot](#screenshot)
    - [Links](#links)
  - [My process](#my-process)
    - [Built with](#built-with)
    - [What I learned](#what-i-learned)
    - [Continued development](#continued-development)
    - [Useful resources](#useful-resources)
  - [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- **Bonus**: Use the local JSON data to dynamically populate the content

### Screenshot

![Desktop](./desktop-screenshot.png)
![Mobile](./mobile-screenshot.png)

### Links

- Solution URL: [GitHub](https://github.com/juanhastier/result-summary-component)
- Live Site URL: [Result Summary Component](https://juanhastier.github.io/result-summary-component)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- CSSOM
- Flexbox
- Mobile-first workflow
- Media queries
- Fetch API
- Dynamic Javascript

### What I learned

I really enjoyed this challenge. To complete it, I used CSSOM to dynamically add styles to each ::before pseudo-element and thus place their respective background images.

```js
...
let myStyleSheet = document.styleSheets[0];
...
const rule = `li:nth-of-type(${index + 1})::before {
  background-image: url("${item.icon}");
}`
myStyleSheet.insertRule(rule, myStyleSheet.cssRules.length)
...
```

### Continued development

For now, I would like to continue my learning path at Frontend Mentor and thus solve increasingly complex challenges.

### Useful resources

- [CSS-Trick: An Introduction and Guide to the CSSOM](https://css-tricks.com/an-introduction-and-guide-to-the-css-object-model-cssom/) - This wonderful article allowed me to understand the key concepts for using CSSOM.
- [CSS Tricks: CSS Flexbox Layout Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) - This is an amazing article which helped me finally understand flexbox layout. I'd recommend it to anyone still learning this concept.
- [CSS Tricks: CSS Grid Layout Guide](https://css-tricks.com/complete-guide-css-grid-layout/) - This is an amazing article which helped me finally understand grid layout. I'd recommend it to anyone still learning this concept.

## Author

- Frontend Mentor - [@juanhastier](https://www.frontendmentor.io/profile/juanhastier)