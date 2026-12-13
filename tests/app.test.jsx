import { screen } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { expect, suite, test } from "vitest";

import CartPage from "../src/view/pages/CartPage";
import ErrorPage from "../src/view/pages/ErrorPage";
import HomePage from "../src/view/pages/HomePage";
import ProductsPage, { ProductCard } from "../src/view/pages/ProductsPage";
import { M_Render, MR_Render } from "./render";
import * as testSamples from "./testSamples";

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

  test('renders error page', () => {
    MR_Render(<ErrorPage />);
    expect(screen.getByTestId('error-page')).toBeVisible();
  });
});

suite('Products Page', () => {

  test('quantity increase on button click', async () => {
    const user = userEvent.setup();

    M_Render(<ProductCard product={testSamples.sampleProductObj} />);
    const button = screen.getByTestId('btn-raise-qty');

    await user.click(button);

    expect(screen.getByTestId('qty-display').textContent).toMatch('1');
  });

  test('quantity decrease on button click', async () => {
    const user = userEvent.setup();

    M_Render(<ProductCard product={testSamples.sampleProductObj} />);
    const buttonRaise = screen.getByTestId('btn-raise-qty');
    const buttonLower = screen.getByTestId('btn-lower-qty');

    await user.tripleClick(buttonRaise);
    await user.click(buttonLower);

    expect(screen.getByTestId('qty-display').textContent).toMatch('2');
  });
});

suite('Cart Page', () => {

  test('quantity increase by 1 on button click', async () => {
    const user = userEvent.setup();

    M_Render(<CartPage userCart={testSamples.sampleCartStr} />);
    const buttonRaise = screen.getAllByTestId('btn-cart-add')[1];

    await user.click(buttonRaise);

    expect(screen.getAllByTestId("cart-item-qty")[1].textContent).toMatch('3');
  });

  test('quantity decrease by 1 on button click', async () => {
    const user = userEvent.setup();

    M_Render(<CartPage userCart={testSamples.sampleCartStr} />);
    const buttonLower = screen.getAllByTestId('btn-cart-minus')[1];

    await user.click(buttonLower);

    expect(screen.getAllByTestId("cart-item-qty")[1].textContent).toMatch('1');
  });

  test('product removed on button click', async () => {
    const user = userEvent.setup();

    M_Render(<CartPage userCart={testSamples.sampleCartStr} />);
    const buttonRemove = screen.getAllByTestId('btn-cart-remove')[2];

    await user.click(buttonRemove);

    expect(screen.getAllByTestId('cart-item-qty')).toHaveLength(2);
  });

  test('cart cleared on button click', async () => {
    const user = userEvent.setup();

    M_Render(<CartPage userCart={testSamples.sampleCartStr} />);
    const buttonClear = screen.getByTestId('btn-cart-clear');

    await user.click(buttonClear);

    expect(screen.getByTestId('cart-empty-state')).toBeVisible();
  });

  test('total price rendered correctly', () => {
    M_Render(<CartPage userCart={testSamples.sampleCartStr} />);
    expect(screen.getByTestId('cart-total-price').textContent).toMatch('Total: $210.00');
  });

  test('total price rendered correctly after button click', async () => {
    const user = userEvent.setup();

    M_Render(<CartPage userCart={testSamples.sampleCartStr} />);
    const buttonRaise = screen.getAllByTestId('btn-cart-add')[0];

    await user.click(buttonRaise);

    expect(screen.getByTestId('cart-total-price').textContent).toMatch('Total: $220.00');
  });
});