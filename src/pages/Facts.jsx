import React, { useState, useEffect } from "react";
import factsData from "../api/factsData.json";
import { Helmet } from "react-helmet-async";

const Facts = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [visibleCount, setVisibleCount] = useState(12);

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  const handleFilter = (e) => {
    setFilter(e.target.value);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 200
      ) {
        setVisibleCount((prev) => prev + 12);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setVisibleCount(12);
  }, [search, filter]);

  // Filter logic
  const filteredFacts = factsData.filter((fact) => {
    const matchesSearch =
      fact.title.toLowerCase().includes(search.toLowerCase()) ||
      fact.fact.toLowerCase().includes(search.toLowerCase()) ||
      fact.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()));
      
    const matchesFilter = filter === "All" || fact.category === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <>
      <Helmet>
        <title>World Facts & Trivia | Worldscopedia</title>
        <meta name="description" content="Discover mind-blowing facts and trivia about countries around the world." />
      </Helmet>
      <section className="section-about container">
      <h2 className="container-title blue-heading">World Trivia & Facts</h2>
      <p className="container-subtitle">
        Explore fascinating trivia about countries, organizations, and our world.
      </p>

      <div className="section-searchFilter" style={{ marginBottom: "5rem" }}>
        <input
          type="text"
          placeholder="Search facts (e.g., Space, Ocean, UN)..."
          value={search}
          onChange={handleSearch}
        />
        
        <select className="select-section" value={filter} onChange={handleFilter}>
          <option value="All">All Categories</option>
          <option value="Country">Country Specific</option>
          <option value="World">World Facts</option>
          <option value="Organization">Organizations</option>
        </select>
      </div>

      <div className="gradient-cards">
        {filteredFacts.length > 0 ? (
          filteredFacts.slice(0, visibleCount).map((factItem) => {
            const { id, category, tags, title, fact } = factItem;
            // Determine box color based on category
            let boxClass = "bg-blue-box";
            if (category === "Country") boxClass = "bg-green-box";
            if (category === "Organization") boxClass = "bg-yellow-box";
            if (category === "World") boxClass = "bg-white-box";

            return (
              <div className="card" key={id}>
                <div className={`container-card ${boxClass}`} style={{ minHeight: "100%" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                    <p className="card-title" style={{ fontSize: "2.2rem", lineHeight: "1.2", paddingBottom: "0" }}>
                      {title}
                    </p>
                    <span style={{ fontSize: "1.2rem", backgroundColor: "rgba(255,255,255,0.1)", padding: "0.4rem 1rem", borderRadius: "2rem", color: "#ddd" }}>
                      {category}
                    </span>
                  </div>
                  <p className="card-description" style={{ color: "#fff", lineHeight: "1.8", marginBottom: "2rem" }}>
                    {fact}
                  </p>
                  <div style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap", marginTop: "auto" }}>
                    {tags.map((tag, index) => (
                      <span key={index} style={{ fontSize: "1.2rem", color: "#aaa", border: "1px solid rgba(255,255,255,0.2)", padding: "0.2rem 0.8rem", borderRadius: "1rem" }}>
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="container-subtitle" style={{ gridColumn: "1 / -1" }}>
            No facts found matching your criteria. Try adjusting your search or category!
          </p>
        )}
      </div>
      </section>
    </>
  );
};

export default Facts;
