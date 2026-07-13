const Card = (inner, extraClass = '') => `<div class="card ${extraClass}">${inner}</div>`;

const Chip = (content, href = null) =>
  href ? `<a class="chip" href="${href}">${content}</a>` : `<span class="chip">${content}</span>`;

const When = (text) => `<span class="when">${text}</span>`;

const Tag = (text) => `<span class="tag">${text}</span>`;

const TagList = (listText, sep = ',') =>
  `<div class="tags">${splitList(listText, sep).map(Tag).join('')}</div>`;

const BulletList = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
