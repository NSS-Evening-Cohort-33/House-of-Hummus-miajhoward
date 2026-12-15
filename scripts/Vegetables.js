export const Veggies = async () => {
  const response = await fetch("http://localhost:8088/vegetables");
  const veggies = await response.json();

  let html = `<div class="choices__veggies">`;

  const veggiesHTML = veggies.map((veggie) => {
    return `<input type="radio" name="vegetable" value="${veggie.id}" /> ${veggie.type}`;
  });

  html += veggiesHTML.join("");
  html += `</div>`;

  return html;
};
