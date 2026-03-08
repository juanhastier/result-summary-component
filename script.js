const summaryList = document.querySelector('.summary-list')
const url = "data.json"

// Make sure we have a stylesheet
let myStyleSheet = document.styleSheets[0];
if (!myStyleSheet) {
  const style = document.createElement('style');
  style.id = 'dynamic-styles';
  document.head.appendChild(style);
  myStyleSheet = style.sheet;
}

fetch(url)
  .then(response => response.json())
  .then(data => dataToHTML(data))
  .catch(error => console.error('Error: ', error))

function dataToHTML(data) {
  let html = ""

  for (const [index, item] of data.entries()) {
    html += /* html */ `<li>
        <h3>${item.category}</h3>
        <p>
          <span class="score-current">${item.score}</span>
          <span class="score-total">/ 100</span>
        </p>
      </li>
    `
    const rule = `li:nth-of-type(${index + 1})::before {
      background-image: url("${item.icon}");
    }`

    myStyleSheet.insertRule(rule, myStyleSheet.cssRules.length)
  }

  summaryList.innerHTML = html
}