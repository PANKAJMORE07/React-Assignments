import Header from "./components/Header";
import RecipeForm from "./components/RecipeForm";
import RecipeTable from "./components/RecipeTable";
import SearchBar from "./components/SearchBar";

function App() {
  return (
    <div className="container mt-4">
      <Header />
      <SearchBar />
      <RecipeForm />
      <RecipeTable />
    </div>
  );
}

export default App;
