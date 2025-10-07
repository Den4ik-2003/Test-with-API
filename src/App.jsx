import { useState } from "react";
import "./App.css";
import { useEffect } from "react";

export default function App() {
  const [cocktails, setCocktails] = useState([]);
  const [search, setSearch] = useState("Vesper");

  useEffect(() => {
    const fetchCocktails = async () => {
      try {
        const response = await fetch(
          `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${search}`
        );
        const result = await response.json();
        setCocktails(result?.drinks || []);
      } catch (error) {
        console.error("Помилка при отриманні даних:", error);
      }
    };

    fetchCocktails();
  }, [search]); 

  const handleClick = (e) => {
    if(e.target.value === "") {
      setSearch("Vesper")
    } else {
      setSearch(e.target.value)
    }
  }

  return (
    <div className="container">
      <h1 className="firstTitle">Cocktails - {search}</h1>
      <input type="text" onChange={handleClick} />
      <div className="cards">
      {cocktails.map((el) => (
        <ul className="card" key={el.idDrink}>
          <li><img src={el.strDrinkThumb} alt="Image" /></li>
          <li className="title">{el.strDrink}</li>
          <li><b>Category:</b> {el.strCategory}</li>
          <li><b>Tags:</b> {el.strTags}</li>
          <li><b>IBA:</b> {el.strIBA}</li>
          <li><b>Alcoholic:</b> {el.strAlcoholic}</li>
          <li><b>Glass:</b> {el.strGlass}</li>
          <li className="instructions"><b>Instructions:</b> {el.strInstructions}</li>
          <li><b>Date:</b> {el.dateModified}</li>
        </ul>
      ))}
    </ div>
    </div>
  );
}
