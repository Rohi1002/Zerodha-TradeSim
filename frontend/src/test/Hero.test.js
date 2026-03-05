import React from "react";
import { render, screen} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import Hero from "../landing_page/home/Hero";
import Signup from "../landing_page/signup/Signup";

//Test Suite

describe('Hero Component', ()=>
{
    test ("render hero image", () =>
    {
        render(<Hero/>);
        const heroImage = screen.getByAltText("Hero Image");
        expect(heroImage).toBeInTheDocument();
        expect(heroImage).toHaveAttribute("src","media/images/homeHero.png")

    });

     test("render signup button", () => {
    render(<Hero />);

    const signupButton = screen.getByRole("button", { name: /sign up for free/i });

    expect(signupButton).toBeInTheDocument();
    expect(signupButton).toHaveClass("btn-primary");
  });

});