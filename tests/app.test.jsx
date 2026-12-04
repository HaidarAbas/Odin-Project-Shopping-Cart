import { screen } from "@testing-library/dom";
import { expect, suite, test } from "vitest";

import Cart from "../src/view/pages/cart";
import Home from "../src/view/pages/home";
import Products from "../src/view/pages/products";
import { M_Render, MR_Render, R_Render } from "./render";

suite('Page Renders', () => {
  test('renders home page', () => {
    MR_Render(<Home />);
    expect(screen.getByTestId('home-page')).toBeVisible();
  });

  test('renders products page', () => {
    MR_Render(<Products />);
    expect(screen.getByTestId('products-page')).toBeVisible();
  });

  test('renders cart page', () => {
    MR_Render(<Cart />);
    expect(screen.getByTestId('cart-page')).toBeVisible();
  });
});

suite('User Behavior', () => {
  test('quantity increase on button click', () => {

  });

  test('quantity decrease on button click', () => {

  });

  test('product added to cart on button click', () => {

  });
});