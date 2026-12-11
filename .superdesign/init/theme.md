Montserrat body, Georgia headings, wine #571e28, warm paper #f7f5f0, ink #282722, border #dfdcd5.

## app\globals.css
\`\`\`
@font-face {
  font-family: Montserrat;
  src: url("/fonts/montserrat-latin.woff2") format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}
:root {
  --ink: #282722;
  --muted: #68655e;
  --line: #dfdcd5;
  --paper: #fff;
  --warm: #f7f5f0;
  --wine: #571e28;
  --serif: Georgia, "Times New Roman", serif;
}
* {
  box-sizing: border-box;
}
html {
  scroll-behavior: smooth;
}
body {
  margin: 0;
  color: var(--ink);
  background: var(--paper);
  font:
    400 1rem/1.6 Montserrat,
    Arial,
    sans-serif;
}
a {
  color: inherit;
  text-decoration: none;
}
button,
input,
select,
textarea {
  font: inherit;
  color: inherit;
}
button {
  border: 0;
  background: none;
  cursor: pointer;
  padding: 0;
}
button:disabled {
  cursor: default;
  opacity: 0.5;
}
input,
select,
textarea {
  min-width: 0;
}
img {
  max-width: 100%;
  display: block;
}
h1,
h2,
h3,
p {
  margin: 0;
}
h1,
h2,
h3 {
  font-weight: 500;
}
h1 {
  font-size: clamp(1.9rem, 3.2vw, 3rem);
  line-height: 1.18;
}
a:focus-visible,
button:focus-visible,
summary:focus-visible,
input:focus-visible,
select:focus-visible,
textarea:focus-visible {
  outline: 2px solid #b37e41;
  outline-offset: 3px;
}
hr {
  border: 0;
  border-top: 1px solid var(--line);
  margin: 1.4rem 0;
}
.icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.6rem;
  height: 2.6rem;
  flex: none;
}
.icon svg {
  stroke-width: 1.55;
}
.skip {
  position: fixed;
  z-index: 100;
  left: 8px;
  top: -5rem;
  padding: 0.6rem 1rem;
  background: #fff;
  color: #111;
}
.skip:focus {
  top: 8px;
}
.wrap,
.foot-inner {
  width: min(1440px, 92%);
  margin: auto;
}
.narrow {
  width: min(670px, 90%);
  margin: 4rem auto 6rem;
  min-height: 40vh;
}
.narrow h1 {
  margin: 1rem 0 1.4rem;
}
.narrow > p,
.info-page section p,
.story p {
  color: #56534f;
  line-height: 1.85;
}
.narrow form {
  margin-top: 1.6rem;
}
.info-page section,
.order-result {
  margin: 2rem 0;
}
.info-page h2,
.order-result h2,
.checkout h2 {
  font-size: 1.25rem;
  margin-bottom: 0.7rem;
}
.text-link,
.section-link {
  text-decoration: underline;
  text-underline-offset: 0.3em;
  font-size: 0.875rem;
}
.solid,
.outline,
.hero-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.9rem 1.6rem;
  min-height: 46px;
  border: 1px solid var(--ink);
  text-align: center;
  font-size: 0.86rem;
  font-weight: 600;
  letter-spacing: 0.035em;
}
.solid {
  background: var(--ink);
  color: white;
}
.solid:hover {
  background: #46433c;
}
.outline {
  background: transparent;
  color: var(--ink);
}
.outline:hover {
  background: #f3f0eb;
}
.header {
  position: relative;
  z-index: 10;
  color: #292823;
  background: #fff;
  border-bottom: 1px solid var(--line);
}
.header.over-hero {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  color: #fff;
  background: linear-gradient(180deg, #15080775, transparent);
  border-color: transparent;
}
.head-top {
  height: 91px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  width: 94%;
  margin: auto;
}
.brand {
  display: inline-flex;
  color: inherit;
}
.wordmark {
  font-family: var(--serif);
  font-size: 3.65rem;
  font-weight: 400;
  letter-spacing: -0.072em;
  line-height: 1.05;
}
.head-tools,
.mobile-start {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  position: absolute;
  right: 0;
}
.head-tools svg,
.mobile-start svg {
  width: 22px;
  height: 22px;
}
.mobile-start {
  display: none;
  right: auto;
  left: 0;
}
.bag-icon {
  position: relative;
}
.bag-icon span {
  font-size: 0.65rem;
  padding: 0 4px;
  border-radius: 1rem;
  position: absolute;
  top: 0;
  right: 0;
  background: var(--wine);
  color: #fff;
}
.desktop-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(0.55rem, 1.4vw, 1.65rem);
  padding: 0 1rem;
  min-height: 49px;
  font-size: clamp(0.76rem, 0.93vw, 0.875rem);
  font-weight: 500;
}
.nav-item {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 49px;
  white-space: nowrap;
}
.desktop-nav a:hover,
.foot-grid a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.nav-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 32px;
}
.dropdown {
  position: absolute;
  top: 100%;
  left: -1rem;
  z-index: 5;
  background: #fff;
  color: var(--ink);
  box-shadow: 0 10px 28px #0002;
  padding: 0.65rem 0;
  min-width: 190px;
  border: 1px solid #e9e6e0;
}
.dropdown a {
  display: block;
  padding: 0.42rem 1rem;
  font-size: 0.83rem;
}
.hero {
  isolation: isolate;
  position: relative;
  background: #491921;
  color: #fff;
  aspect-ratio: 1.95;
  max-height: 790px;
  min-height: 520px;
  display: flex;
  align-items: center;
  overflow: hidden;
}
.hero-photo,
.hero-shade {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
}
.hero-photo {
  object-fit: cover;
  object-position: 48% center;
}
.hero-shade {
  background:
    linear-gradient(90deg, #21060920, transparent 65%),
    linear-gradient(0deg, #17060728, transparent 18%);
}
.hero-copy {
  margin: 5.5rem 0 0 8.3%;
  max-width: 45%;
  animation: arrive 0.7s ease-out;
}
@keyframes arrive {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.hero-kicker,
.overline {
  font-size: 0.78rem;
  text-transform: uppercase;
  font-weight: 500;
  letter-spacing: 0.2em;
}
.hero-copy h1,
.feature-banner h2 {
  font: 400 clamp(3rem, 5.55vw, 6.3rem) / 1.04 var(--serif);
  letter-spacing: -0.055em;
  max-width: 6.5em;
  text-wrap: balance;
  margin: 0.7rem 0 1.5rem;
}
.hero-cta {
  border-color: #ffffffe6;
  color: white;
  background: #1e090a16;
  padding: 0.77rem 1.6rem;
  font-size: 0.79rem;
  text-transform: uppercase;
  letter-spacing: 0.11em;
}
.hero-cta:hover {
  background: #fff;
  color: #2b2421;
}
.slide-control {
  position: absolute;
  top: 52%;
  width: 36px;
  height: 36px;
  border-radius: 100%;
  display: grid;
  place-content: center;
  background: #ffffffe0;
  color: #42322f;
}
.slide-control svg {
  width: 18px;
  stroke-width: 1.5;
}
.slide-control.prev {
  left: 1.5%;
}
.slide-control.next {
  right: 1.5%;
}
.dots {
  display: flex;
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
}
.dots button {
  width: 22px;
  height: 28px;
  display: grid;
  place-content: center;
}
.dots span {
  display: block;
  border-radius: 50%;
  width: 8px;
  height: 8px;
  border: 1px solid #fff;
}
.dots [aria-current="true"] span {
  background: #fff;
}
.section {
  padding: 2.8rem 0 2.55rem;
  text-align: center;
}
.section h2,
.garden h2 {
  margin: 0 0 1.8rem;
  color: #616161;
  font-size: clamp(1.4rem, 2.1vw, 1.82rem);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.065em;
}
.product-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 2rem 1.2rem;
  text-align: left;
}
.product-card {
  min-width: 0;
}
.card-photo {
  position: relative;
  overflow: hidden;
  background: var(--warm);
}
.card-photo img {
  width: 100%;
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
  transition: transform 0.5s;
}
.card-photo a:hover img {
  transform: scale(1.035);
}
.new-label {
  position: absolute;
  top: 0.7rem;
  left: 0.7rem;
  background: #fff;
  color: var(--ink);
  font-size: 0.72rem;
  padding: 0.1rem 0.55rem;
}
.quick-add {
  position: absolute;
  right: 0.65rem;
  bottom: 0.65rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  min-width: 34px;
  height: 34px;
  border-radius: 25px;
  background: #fff;
  color: #302c24;
  box-shadow: 0 2px 8px #0001;
  padding: 0 0.5rem;
}
.quick-add span {
  display: none;
  font-size: 0.75rem;
}
.quick-add:hover span,
.quick-add:focus-visible span {
  display: inline;
}
.card-name {
  display: block;
  font-size: 1rem;
  line-height: 1.4;
  margin-top: 0.8rem;
}
.price {
  font-size: 0.91rem;
  display: block;
  margin-top: 0.2rem;
  color: #494640;
}
.section-link {
  display: inline-block;
  margin-top: 1.8rem;
}
.category-grid,
.journal-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.3rem;
}
.category-grid a {
  position: relative;
  overflow: hidden;
  color: #fff;
}
.category-grid img {
  width: 100%;
  aspect-ratio: 1.13;
  object-fit: cover;
}
.category-grid a:after {
  content: "";
  position: absolute;
  inset: 50% 0 0;
  background: linear-gradient(transparent, #1e110ba6);
}
.category-grid span {
  position: absolute;
  z-index: 1;
  bottom: 1.5rem;
  left: 0;
  right: 0;
  text-align: center;
  font: 400 clamp(1.5rem, 2.7vw, 2.65rem) / 1.1 var(--serif);
}
.garden {
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: #ebeee2;
  margin: 1.5rem 0;
  text-align: center;
  align-items: center;
}
.garden img {
  width: 100%;
  height: clamp(240px, 30vw, 460px);
  object-fit: cover;
  object-position: 50% 58%;
}
.garden div {
  padding: 2rem;
}
.garden h2 {
  color: #454738;
  margin-bottom: 0.8rem;
}
.garden p {
  margin-bottom: 1.3rem;
}
.feature-banner {
  position: relative;
  display: flex;
  align-items: center;
  aspect-ratio: 3.2;
  background: #332511;
  color: #fff;
}
.feature-banner img {
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.feature-banner div {
  position: relative;
  left: 8%;
}
.feature-banner h2 {
  margin-top: 0;
}
footer {
  background: #f7f6f3;
  border-top: 1px solid var(--line);
  margin-top: 1.5rem;
}
.foot-inner {
  padding: 3.5rem 0 1.5rem;
}
.foot-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr) 1.6fr;
  gap: 1.5rem;
}
.foot-grid h3 {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.65rem;
}
.foot-grid a,
.foot-grid p {
  display: block;
  color: #5c5954;
  font-size: 0.875rem;
  line-height: 1.85;
}
.newsletter form,
.search-form {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  border-bottom: 1px solid #807c74;
  padding: 0.55rem 0;
}
.newsletter input,
.search-form input {
  flex: 1;
  width: 100%;
  background: transparent;
  border: 0;
  outline: 0;
  font-size: 0.9rem;
}
.newsletter button,
.search-form button {
  font-size: 0.8rem;
  white-space: nowrap;
  font-weight: 600;
}
.foot-base {
  display: flex;
  align-items: center;
  gap: 1.3rem;
  border-top: 1px solid var(--line);
  margin-top: 2.8rem;
  padding-top: 1.5rem;
  font-size: 0.77rem;
  color: var(--muted);
}
.foot-base .brand {
  margin-right: auto;
  color: var(--ink);
}
.foot-base .wordmark {
  font-size: 2rem;
}
.overlay {
  position: fixed;
  inset: 0 0 0 auto;
  width: min(460px, 100%);
  height: 100dvh;
  max-height: 100dvh;
  max-width: 100%;
  margin: 0;
  border: 0;
  padding: 1.4rem 1.5rem;
  overflow: auto;
  color: var(--ink);
  background: #fff;
  box-shadow: -6px 0 32px #0002;
}
.overlay::backdrop {
  background: #16120f73;
}
.drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--line);
  padding: 0.3rem 0 1.15rem;
}
.drawer-head h2 {
  font-size: 1.5rem;
}
.drawer-head small {
  font-size: 1rem;
}
.search-panel {
  width: min(600px, 100%);
}
.search-panel h3,
.suggested h3 {
  font-size: 1.05rem;
  margin: 1.6rem 0 1rem;
}
.suggest-list {
  display: grid;
  gap: 0.7rem;
}
.suggest-list a {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.suggest-list img {
  width: 62px;
  height: 62px;
  object-fit: cover;
}
.suggest-list small,
.bag-lines small,
.summary-line small {
  display: block;
  color: var(--muted);
  font-size: 0.78rem;
  margin: 0.2rem 0;
}
.search-form {
  margin-top: 1rem;
}
.mobile-nav {
  inset: 0 auto 0 0;
}
.mobile-nav .wordmark {
  font-size: 2rem;
}
.mobile-nav-row,
.mobile-nav > a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--line);
  padding: 0.5rem 0;
  min-height: 48px;
}
.mobile-sub a {
  display: block;
  padding: 0.4rem 1rem;
  font-size: 0.9rem;
}
.empty,
.completion {
  text-align: center;
  padding: 4rem 1rem;
}
.empty {
  display: grid;
  justify-items: center;
  gap: 1.2rem;
}
.empty h3,
.empty h2 {
  font-size: 1.4rem;
}
.suggested .product-grid {
  grid-template-columns: repeat(2, 1fr);
}
.bag-lines {
  list-style: none;
  margin: 0;
  padding: 0;
}
.bag-lines li {
  display: grid;
  grid-template-columns: 76px 1fr auto;
  align-items: start;
  gap: 0.75rem;
  padding: 1.25rem 0;
  border-bottom: 1px solid var(--line);
  font-size: 0.88rem;
}
.bag-lines img {
  object-fit: cover;
  width: 76px;
  height: 88px;
}
.line-end {
  display: flex;
  align-self: stretch;
  align-items: flex-end;
  flex-direction: column;
  justify-content: space-between;
}
.line-end strong,
.summary-line strong {
  white-space: nowrap;
  font-weight: 500;
}
.stepper {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  min-height: 32px;
  border: 1px solid var(--line);
}
.stepper button {
  display: grid;
  place-content: center;
  width: 27px;
  height: 29px;
}
.stepper span {
  min-width: 15px;
  text-align: center;
  font-size: 0.85rem;
}
.bag-total {
  padding: 1.3rem 0;
  text-align: center;
}
.bag-total p,
.totals p {
  display: flex;
  justify-content: space-between;
}
.bag-total small {
  display: block;
  text-align: left;
  color: var(--muted);
}
.bag-total .solid {
  display: flex;
  margin: 1rem 0 0.5rem;
}
.cart-page {
  max-width: 820px;
  padding: 3rem 0;
}
.crumb {
  font-size: 0.78rem;
  color: var(--muted);
  margin: 1.45rem 0 1.8rem;
}
.crumb a:hover {
  text-decoration: underline;
}
.listing {
  padding-bottom: 4rem;
  min-height: 50vh;
}
.listing h1 {
  text-align: center;
  margin: 2.7rem 0;
}
.listing-tools,
.filters {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.9rem 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  font-size: 0.875rem;
  margin: 1.8rem 0;
}
.filter-toggle,
.sort {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}
.sort {
  margin-left: auto;
}
select {
  border: 1px solid var(--line);
  background-color: #fff;
  padding: 0.55rem 0.8rem;
}
.filters {
  margin-top: -1rem;
  border-top: 0;
  align-items: flex-end;
}
.filters label {
  display: grid;
  gap: 0.25rem;
}
.filters .text-link {
  margin-left: auto;
}
.dense-grid .product-grid {
  grid-template-columns: repeat(5, minmax(0, 1fr));
}
.inline.search-form {
  max-width: 520px;
  margin: 1rem auto;
}
.detail-cols {
  display: grid;
  grid-template-columns: 1.1fr 0.95fr;
  gap: clamp(2rem, 5vw, 6rem);
  align-items: start;
}
.detail-photo {
  position: relative;
  width: 100%;
  cursor: zoom-in;
}
.detail-photo img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}
.detail-photo span,
.zoom-photo button {
  position: absolute;
  right: 1rem;
  bottom: 1rem;
  border-radius: 50%;
  background: #fff;
  width: 36px;
  height: 36px;
  display: grid;
  place-content: center;
}
.detail-info h1 {
  font: 400 clamp(2.2rem, 3.6vw, 4rem) / 1.1 var(--serif);
  letter-spacing: -0.045em;
  margin: 0.5rem 0 0.8rem;
}
.detail-price {
  font-size: 1.3rem;
}
.detail-info small {
  color: var(--muted);
  font-size: 0.8rem;
}
.detail-info > p:not(.detail-price) {
  line-height: 1.8;
  color: #534e48;
}
.detail-info .overline {
  color: var(--muted);
}
.finish,
.qty-field {
  margin: 1.2rem 0;
}
.finish strong {
  display: inline-block;
  font-size: 0.85rem;
  font-weight: 500;
  border: 1px solid var(--line);
  padding: 0.1rem 0.6rem;
  margin-left: 0.5rem;
}
.qty-field {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.gift {
  font-size: 0.9rem;
  display: flex;
  gap: 0.6rem;
  align-items: center;
}
.buy-buttons {
  display: flex;
  gap: 0.7rem;
  margin: 1.3rem 0 1.6rem;
}
.buy-buttons > * {
  flex: 1;
}
details {
  border-top: 1px solid var(--line);
  font-size: 0.88rem;
}
details:last-child {
  border-bottom: 1px solid var(--line);
}
summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  padding: 1rem 0;
  font-weight: 500;
}
summary::-webkit-details-marker {
  display: none;
}
details[open] summary svg {
  transform: rotate(180deg);
}
details p {
  padding-bottom: 1.2rem;
  color: var(--muted);
}
.zoom-photo {
  inset: 0;
  margin: auto;
  width: min(80vh, 90vw);
  height: fit-content;
  padding: 0;
}
.zoom-photo img {
  width: 100%;
}
.zoom-photo button {
  top: 0.5rem;
  right: 0.5rem;
  z-index: 1;
}
.checkout {
  max-width: 1150px;
  padding-bottom: 4.5rem;
}
.checkout-cols {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: clamp(2rem, 5vw, 5rem);
  align-items: start;
  margin-top: 2rem;
}
.checkout h2 {
  margin: 1.4rem 0 0.8rem;
}
.checkout h2:first-child {
  margin-top: 0;
}
.field {
  display: grid;
  gap: 0.3rem;
  margin-bottom: 1rem;
  font-size: 0.88rem;
}
.field input,
.field textarea,
.field select {
  padding: 0.72rem 0.9rem;
  border: 1px solid #bfbcb4;
  border-radius: 0;
  background: #fff;
  width: 100%;
}
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}
.payment,
.summary,
.receipt,
.order-result {
  background: var(--warm);
  padding: 1.3rem 1.5rem;
}
.payment p,
.fine {
  font-size: 0.88rem;
  margin: 0.3rem 0;
}
.fine {
  color: var(--muted);
  margin: 1rem 0;
}
.fine a {
  text-decoration: underline;
}
.summary-line {
  display: grid;
  grid-template-columns: 64px 1fr auto;
  gap: 0.8rem;
  align-items: center;
  margin: 1rem 0;
  font-size: 0.87rem;
}
.summary-line img {
  width: 64px;
  height: 64px;
  object-fit: cover;
}
.totals {
  border-top: 1px solid var(--line);
  padding-top: 1rem;
  margin: 1.3rem 0 1rem;
}
.totals p {
  margin: 0.3rem 0;
}
.error {
  color: #982d2d;
  margin: 1rem 0;
}
.completion {
  max-width: 640px;
  min-height: 50vh;
}
.completion h1 {
  margin: 1rem 0;
}
.check {
  display: inline-flex;
  border-radius: 50%;
  padding: 0.8rem;
  background: #e9edde;
  color: #455035;
}
.receipt {
  margin: 1.4rem 0;
}
.receipt span,
.recent-order {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.4rem 0;
}
.completion .text-link {
  display: block;
  margin-top: 1rem;
}
.recent-order {
  width: 100%;
  font-size: 0.88rem;
  border-bottom: 1px solid var(--line);
  text-align: left;
}
.story > img {
  width: 100%;
  max-height: 400px;
  object-fit: cover;
  margin-bottom: 1.5rem;
}
.story > p {
  margin: 1rem 0;
}
.journal-grid {
  margin-top: 2rem;
  text-align: left;
}
.journal-grid img {
  width: 100%;
  aspect-ratio: 1.3;
  object-fit: cover;
}
.journal-grid h2 {
  font: 400 1.6rem/1.25 var(--serif);
  text-transform: none;
  color: var(--ink);
  letter-spacing: 0;
  margin-top: 1rem;
}
@media (min-width: 1650px) {
  .hero {
    min-height: 740px;
  }
  .head-top {
    height: 102px;
  }
}
@media (max-width: 1100px) {
  .desktop-nav {
    gap: 0.6rem;
    font-size: 0.74rem;
  }
  .nav-toggle {
    width: 13px;
  }
  .foot-grid {
    grid-template-columns: repeat(4, 1fr);
  }
  .newsletter {
    grid-column: span 2;
  }
}
@media (max-width: 950px) {
  .desktop-nav {
    display: none;
  }
  .mobile-start {
    display: flex;
  }
  .desktop-search {
    display: none;
  }
  .head-top {
    height: 76px;
  }
  .wordmark {
    font-size: 2.9rem;
  }
  .hero {
    min-height: 470px;
  }
  .hero-copy {
    margin-top: 2rem;
  }
  .detail-cols {
    gap: 1.6rem;
  }
  .product-grid {
    gap: 1.4rem 0.85rem;
  }
}
@media (max-width: 700px) {
  .wrap,
  .foot-inner {
    width: 92%;
  }
  .narrow {
    margin: 2rem auto 3rem;
  }
  .head-top {
    width: 94%;
    height: 66px;
  }
  .head-tools,
  .mobile-start {
    gap: 0;
  }
  .head-top .icon {
    width: 34px;
    height: 40px;
  }
  .head-tools svg,
  .mobile-start svg {
    width: 20px;
    height: 20px;
  }
  .wordmark {
    font-size: 2.55rem;
  }
  .hero {
    aspect-ratio: auto;
    min-height: 440px;
    height: min(136vw, 650px);
    align-items: flex-end;
  }
  .hero-photo {
    object-position: 78% center;
  }
  .hero-shade {
    background: linear-gradient(
      180deg,
      #210d1466,
      transparent 26%,
      transparent 53%,
      #1b090bdd
    );
  }
  .hero-copy {
    margin: 0 8% 3.2rem;
    max-width: 86%;
    text-shadow: 0 2px 12px #240d16a0;
  }
  .hero-copy h1 {
    font-size: clamp(2.85rem, 10.5vw, 4.3rem);
    margin: 0.3rem 0 0.8rem;
    max-width: none;
  }
  .hero-kicker {
    font-size: 0.69rem;
  }
  .hero-cta {
    font-size: 0.72rem;
    padding: 0.6rem 1.1rem;
    min-height: 40px;
  }
  .slide-control {
    width: 28px;
    height: 28px;
    top: 49%;
  }
  .slide-control.prev {
    left: 2%;
  }
  .slide-control.next {
    right: 2%;
  }
  .dots {
    bottom: 8px;
  }
  .section {
    padding: 2rem 0 1.7rem;
  }
  .section h2,
  .garden h2 {
    margin-bottom: 1.2rem;
  }
  .product-grid,
  .dense-grid .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.3rem 0.65rem;
  }
  .card-name {
    font-size: 0.88rem;
    margin-top: 0.5rem;
  }
  .price {
    font-size: 0.82rem;
  }
  .new-label {
    font-size: 0.65rem;
    top: 0.4rem;
    left: 0.4rem;
  }
  .quick-add {
    bottom: 0.4rem;
    right: 0.4rem;
  }
  .category-grid {
    gap: 0.45rem;
  }
  .category-grid img {
    aspect-ratio: 0.76;
  }
  .category-grid span {
    font-size: 1.08rem;
    bottom: 0.7rem;
  }
  .garden {
    grid-template-columns: 1fr 1fr;
    margin: 0.7rem 0;
  }
  .garden img {
    height: 220px;
  }
  .garden div {
    padding: 0.8rem;
  }
  .garden p {
    font-size: 0.82rem;
  }
  .garden .outline {
    font-size: 0.72rem;
    padding: 0.5rem 0.7rem;
    min-height: 34px;
  }
  .feature-banner {
    aspect-ratio: 2;
  }
  .feature-banner img {
    object-position: 70% center;
  }
  .feature-banner h2 {
    font-size: 2.5rem;
  }
  .foot-inner {
    padding: 2rem 0 1rem;
  }
  .foot-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.6rem 0.8rem;
  }
  .foot-base {
    flex-wrap: wrap;
    gap: 0.65rem 1rem;
  }
  .overlay {
    padding: 1rem;
  }
  .detail-cols,
  .checkout-cols {
    grid-template-columns: 1fr;
    gap: 1.4rem;
  }
  .detail-info h1 {
    font-size: 2.25rem;
  }
  .detail-info .detail-price {
    font-size: 1.2rem;
  }
  .crumb {
    margin: 1rem 0;
  }
  .listing h1 {
    margin: 1.7rem 0;
  }
  .listing-tools {
    flex-wrap: wrap;
    gap: 0.5rem;
    font-size: 0.77rem;
  }
  .density {
    display: none;
  }
  .sort {
    gap: 0.25rem;
  }
  .sort select {
    max-width: 119px;
    padding: 0.4rem;
    font-size: 0.79rem;
  }
  .filters {
    flex-wrap: wrap;
  }
  .checkout h1 {
    margin-top: 1.6rem;
  }
  .checkout-cols {
    display: flex;
    flex-direction: column-reverse;
    align-items: stretch;
  }
  .summary-line {
    grid-template-columns: 48px 1fr auto;
  }
  .summary-line img {
    width: 48px;
    height: 48px;
  }
  .summary {
    padding: 1rem;
  }
  .cart-page {
    padding: 1rem 0;
  }
  .form-grid {
    gap: 0.6rem;
  }
  .journal-grid {
    grid-template-columns: 1fr;
  }
  .journal-grid img {
    aspect-ratio: 2;
  }
  .receipt span {
    flex-wrap: wrap;
  }
  .checkout .solid {
    width: 100%;
  }
}
@media (prefers-reduced-motion: reduce) {
  * {
    scroll-behavior: auto !important;
    transition: none !important;
    animation: none !important;
  }
}
.recent-searches {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  align-items: center;
}
.recent-searches a {
  border: 1px solid var(--line);
  padding: 0.24rem 0.65rem;
  font-size: 0.85rem;
}

\`\`\`