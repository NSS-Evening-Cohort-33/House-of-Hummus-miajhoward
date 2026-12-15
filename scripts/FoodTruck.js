import { Sales } from "./Sales.js";
import { Entrees } from "./Entrees.js";
import { Veggies } from "./Vegetables.js";

export const FoodTruck = async () => {
  const entreesHTML = await Entrees();
  const veggiesHTML = await Veggies();
  const salesHTML = Sales();
  return `
        <header class="header">
            <img src="./images/hummus.png" class="logo" />
            <h1 class="title">Laura Kathryn's House of Hummus</h1>
        </header>

             <article class="choices">
       ${entreesHTML}
       ${veggiesHTML}
       </article>
       <article>
            <button id="purchase">Purchase Combo</button>
        </article>

        <article class="customerOrders">
            <h2>Monthly Sales</h2>
            ${salesHTML}
        </article>

    `;
};
