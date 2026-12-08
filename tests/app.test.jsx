import { screen } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { expect, suite, test } from "vitest";

import CartPage from "../src/view/pages/CartPage";
import HomePage from "../src/view/pages/HomePage";
import ProductsPage, { ProductCard } from "../src/view/pages/ProductsPage";
import { M_Render, MR_Render, R_Render } from "./render";
import { sampleProductObj } from "./testSamples";

suite('Page Renders', () => {
  test('renders home page', () => {
    MR_Render(<HomePage />);
    expect(screen.getByTestId('home-page')).toBeVisible();
  });

  test('renders products page', () => {
    MR_Render(<ProductsPage />);
    expect(screen.getByTestId('products-page')).toBeVisible();
  });

  test('renders cart page', () => {
    MR_Render(<CartPage />);
    expect(screen.getByTestId('cart-page')).toBeVisible();
  });
});

suite('Products Page', () => {

  test('quantity increase on button click', async () => {
    const user = userEvent.setup();

    M_Render(<ProductCard product={sampleProductObj} />);
    const button = screen.getByTestId('btn-raise-qty');

    await user.click(button);

    expect(screen.getByTestId('qty-display').textContent).toMatch('1');
  });

  test('quantity decrease on button click', async () => {
    const user = userEvent.setup();

    M_Render(<ProductCard product={sampleProductObj} />);
    const buttonRaise = screen.getByTestId('btn-raise-qty');
    const buttonLower = screen.getByTestId('btn-lower-qty');

    await user.tripleClick(buttonRaise);
    await user.click(buttonLower);

    expect(screen.getByTestId('qty-display').textContent).toMatch('2');
  });
});

suite('Cart Page', () => {

  test('quantity increase by 1 on button click', async () => {

  });

  test('quantity decrease by 1 on button click', async () => {

  });

  test('product removed on button click', async () => {

  });

  test('cart cleared on button click', async () => {

  });

  test('total price rendered', () => {

  });
});