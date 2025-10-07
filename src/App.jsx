import { useEffect, useState } from "react";

import Trie from "./utils/Trie.js";
import { countries } from "./assets/countries.js";

export default function App() {
  const [trie] = useState(() => {
    const t = new Trie();
    countries.forEach((country) => t.insert(country.name));
    return t;
  });

  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    if (input.length > 0) {
      const results = trie.search(input);
      setSuggestions(results);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [input, trie]);

  // Handle user selection from the suggestions dropdown.
  const handleSelection = (word) => {
    setInput(word);
    setShowSuggestions(false);
    setSuggestions([]);
  };

  // handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Hello");
    setInput("");
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl mb-4">Trie Autocomplete</h1>
      <div className="relative w-2xs">
        {/* Input form for entering a country name and submiting the search */}
        <form onSubmit={handleSubmit} className="mb-1">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search for a country (e.g India)"
            className="border border-gray-300 p-2 w-2xs rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </form>
        {/* Conditionally display the autocomplete dropmenu */}
        {showSuggestions && suggestions.length > 0 && (
          <ul className="border border-gray-300 absolute w-full rounded-lg overflow-hidden">
            {suggestions.map((word, idx) => (
              <li
                key={idx}
                onClick={() => handleSelection(word)}
                className="px-2 py-1 cursor-pointer hover:bg-gray-50"
              >
                {word}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
