export const Entrees = async () => {
  const response = await fetch("http://localhost:8088/entrees");
  const entrees = await response.json();

  let html = `<div class="choices__base">`;

  const entreesHTML = entrees.map((entree) => {
    return `<input type="radio" name="entree" value="${entree.id}" /> ${entree.name}`;
  });

  html += entreesHTML.join("");
  html += `</div>`;

  return html;
};
