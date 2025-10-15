import RecipeFinder from "./src/assets/recipefinder.png";
import React from "react"
export default function Header() {
    return (
        <header>
            <img src={RecipeFinder} alt="recipefinder" />
            <h1>TasteMind AI</h1>
        </header>
    )
}