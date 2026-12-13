# CartVerse 3.0

CartVerse is a student-level e-commerce frontend project built with React and Vite. This version continues the earlier CartVerse project and adds REST API product loading, debounced search, pagination, an admin product dashboard, and basic automated tests.

## Technologies

- HTML5, CSS3 and JavaScript ES6+
- React 19 and React Router
- Redux Toolkit and Context API
- Fetch API and async/await
- Jest and React Testing Library
- Vite
- LocalStorage and SessionStorage

## Run the project

1. Install Node.js LTS.
2. Extract the ZIP file and open the `CartVerse-React` folder in VS Code.
3. Open the terminal in this folder.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the local URL shown in the terminal. Vite normally uses `http://localhost:5173`.

## Main features

### Customer section

- Responsive home page and product catalogue
- Product search with a 450 ms debounce
- Category filtering and price/rating sorting
- Pagination with eight products per page
- Product details and related products
- Wishlist and shopping cart using Redux Toolkit
- Cart quantity updates and coupon code `VERSE10`
- Login and signup demo using Context API
- Checkout form validation and demo order confirmation
- Order history

### Admin section

- Open the Admin page from the top navigation or visit `/admin`
- Add products
- Edit products
- Delete products
- View the number of products and categories managed in the browser
- Admin products are saved in LocalStorage

### API integration

The Shop page requests products from the DummyJSON REST API using Fetch and async/await. If the API is not available, the application continues with the products included in the project. The API URL can be changed in the `.env` file by setting `VITE_API_URL`. A sample file is included as `.env.example`.

### Testing

Run `npm test` to execute the Jest and React Testing Library tests for the Admin product form.

## Main routes

- `/` — Home page
- `/shop` — Products, search, filters and pagination
- `/product/:id` — Product details
- `/cart` — Shopping cart
- `/wishlist` — Wishlist
- `/account` — Login and signup demo
- `/checkout` — Checkout
- `/orders` — Order history
- `/admin` — Admin product management
- `/confirmation/:id` — Order confirmation

## Suggested viva topics

- React components, JSX, props and state
- useState, useEffect and useMemo
- React Router
- Redux Toolkit, useSelector and useDispatch
- Context API
- Fetch API, REST API, promises and async/await
- Debouncing, filtering, sorting and pagination
- CRUD operations
- Form validation
- Jest and React Testing Library
- LocalStorage and SessionStorage
- Vite build and deployment

## Build and deployment

Run `npm run build` to create the production build in the `dist` folder. The project can be deployed on Vercel or Netlify by connecting the Git repository and using `npm run build` as the build command with `dist` as the output folder.

## Project limitations

This is an academic frontend demonstration. The Admin page stores its products in the current browser and does not use secure server-side authorization. Login and checkout are demonstrations only. No real payment is collected, and there is no permanent backend database. Products from the external API need an internet connection. Do not use the demo authentication or browser storage as a production security system.
