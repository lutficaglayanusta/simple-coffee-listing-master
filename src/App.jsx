import { useEffect, useState } from "react";
import axios from "axios";
import Card from "./components/Card/Card";
import Button from "./components/Button/Button";
import "./App.css";

function App() {
  const [coffeeData, setCoffeeData] = useState([]);
  const [filter, setFilter] = useState(false);

  const newCoffee = coffeeData.filter((item) => item.available === true);
  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await axios.get(
          "https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/4-frontend-libaries/challenges/group_1/data/simple-coffee-listing-data.json"
        );
        console.log(response.data);
        setCoffeeData(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchApi();
  }, []);
  return (
    <>
      <section className="section">

      </section>
      <div className="container">
        <h1>Our Collection</h1>

        <p className="description">
          Introducing our Coffee Collection, a selection of unique coffees from
          different roast types and origins, expertly roasted in small batches
          and shipped fresh weekly.
        </p>
        <Button setFilter={setFilter} />
        <ul className="list">
          {filter
            ? newCoffee.map((item) => <Card key={item.id} coffee={item} />)
            : coffeeData.map((item) => <Card key={item.id} coffee={item} />)}
          {}
        </ul>
      </div>
    </>
  );
}

export default App;
