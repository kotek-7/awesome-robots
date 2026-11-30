import { marked } from "https://cdn.jsdelivr.net/npm/marked@18.3.0/lib/marked.esm.js";

const main = document.querySelector("main");
const response = await fetch(main.querySelector("a").href);
if (response.ok) {
  main.innerHTML = marked.parse(await response.text());

  for (const link of main.querySelectorAll("p > a:only-child")) {
    if (!/^https:\/\/x\.com\/\w+\/status\/\d+$/.test(link.href)) continue;

    if (link.parentElement.textContent.trim() !== link.textContent) continue;

    const quote = document.createElement("blockquote");
    quote.className = "twitter-tweet";
    quote.dataset.lang = "ja";
    quote.dataset.conversation = "none";
    link.parentElement.replaceWith(quote);
    quote.append(link);
  }

  const script = document.createElement("script");
  script.src = "https://platform.twitter.com/widgets.js";
  document.body.append(script);
}
