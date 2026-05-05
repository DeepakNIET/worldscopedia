import React, { useEffect, useState } from "react";
import { getCountryData } from "../api/postApi";
import CountryCard from "../Components/Layout/CountryCard";
import SearchFilter from "../Components/UI/SearchFilter";
import { useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import SkeletonCard from "../Components/UI/SkeletonCard";
import { Helmet } from "react-helmet-async";

const Country = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const { data: countries = [], isPending, isError, error } = useQuery({
    queryKey: ['countries'],
    queryFn: getCountryData,
  });

  const [visibleCount, setVisibleCount] = useState(12);

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 200
      ) {
        setVisibleCount((prev) => prev + 8);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setVisibleCount(12);
  }, [search, filter]);

  if (isError) {
    toast.error(error.message || "Failed to load countries");
    return <p className="container-subtitle">Failed to load country data. Please try again later.</p>;
  }

  const searchCountry = (country) => {
    if (search) {
      return country.name.common.toLowerCase().includes(search.toLowerCase());
    }
    return country;
  };

  const filterRegion = (country) => {
    if (filter === "all") return country;
    return country.region === filter;
  };

  const filterCountries = countries.filter(
    (country) => searchCountry(country) && filterRegion(country)
  );

  return (
    <>
      <Helmet>
        <title>All Countries | Worldscopedia</title>
        <meta name="description" content="Explore and filter through all the countries of the world." />
      </Helmet>
      
      <section className="country-section container">
        <SearchFilter
          search={search}
          setSearch={setSearch}
          filter={filter}
          setFilter={setFilter}
        />

        <ul className="grid grid-four-cols">
          {isPending ? (
            Array.from({ length: 12 }).map((_, index) => <SkeletonCard key={index} />)
          ) : filterCountries.length > 0 ? (
            filterCountries.slice(0, visibleCount).map((curCountry, index) => {
              return <CountryCard country={curCountry} key={index} />;
            })
          ) : (
            <p className="container-subtitle" style={{ gridColumn: "1 / -1" }}>No countries found matching your criteria.</p>
          )}
        </ul>
      </section>
    </>
  );
};

export default Country;
