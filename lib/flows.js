import http from 'k6/http';
import { check, group, sleep } from 'k6';
import { BASE_URL, HEADERS } from './config.js';

const pizzaRequest = () =>
  JSON.stringify({
    maxCaloriesPerSlice: 1000,
    mustBeVegetarian: Math.random() < 0.3,
    excludedIngredients: [],
    excludedTools: [],
    maxNumberOfToppings: 5,
    minNumberOfToppings: 2,
  });

/** One realistic user session: open the site, read a quote, get a recommendation. */
export function userJourney() {
  group('01 open home page', () => {
    const res = http.get(`${BASE_URL}/`, { tags: { name: 'home' } });
    check(res, { 'home: status 200': (r) => r.status === 200 });
  });

  group('02 load quotes', () => {
    const res = http.get(`${BASE_URL}/api/quotes`, { tags: { name: 'quotes' } });
    check(res, {
      'quotes: status 200': (r) => r.status === 200,
      'quotes: list is not empty': (r) => (r.json('quotes') || []).length > 0,
    });
  });

  sleep(Math.random() * 2 + 1); // think time 1–3 s

  group('03 get pizza recommendation', () => {
    const res = http.post(`${BASE_URL}/api/pizza`, pizzaRequest(), {
      headers: HEADERS,
      tags: { name: 'recommend_pizza' },
    });
    check(res, {
      'pizza: status 200': (r) => r.status === 200,
      'pizza: has a name': (r) => typeof r.json('pizza.name') === 'string',
      'pizza: has dough and ingredients': (r) =>
        !!r.json('pizza.dough.name') && (r.json('pizza.ingredients') || []).length > 0,
      'pizza: respects calorie limit': (r) => {
        const p = r.json('pizza');
        if (!p) return false;
        const kcal = p.dough.caloriesPerSlice + p.ingredients.reduce((s, i) => s + i.caloriesPerSlice, 0);
        return kcal <= 1000; // matches maxCaloriesPerSlice in the request
      },
    });
  });

  sleep(Math.random() * 2 + 1);
}
