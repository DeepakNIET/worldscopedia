import React from "react";
import { NavLink, useParams } from "react-router-dom";
import { getCountryIndData } from "../../api/postApi";
import Loader from "../UI/Loader";
import { useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { Helmet } from "react-helmet-async";

const CountryDetails = () => {
  const params = useParams();

  const { data, isPending, isError, error } = useQuery({
    queryKey: ['country', params.id],
    queryFn: () => getCountryIndData(params.id),
  });

  if (isPending) return <Loader />;

  if (isError) {
    toast.error(error.message || `Failed to load details for ${params.id}`);
    return (
      <section className="card country-details-card container">
        <p className="container-subtitle">Failed to load country data. Please try again later.</p>
        <NavLink to="/country" className="backBtn read-button">
          <button className="glow-btn btn btn-darken btn-inline bg-white-box explore-btn">Go Back</button>
        </NavLink>
      </section>
    );
  }

  const country = data?.[0];

  return (
    <>
      {country && (
        <Helmet>
          <title>{country.name.official} | Worldscopedia</title>
          <meta name="description" content={`Learn more about ${country.name.official}, including its population, region, capital, and native names.`} />
        </Helmet>
      )}
      <section className="card country-details-card container">
        <div className="container-card country-box bg-white-box">
          {country && (
            <div className="country-image grid grid-two-cols">
              <img
                src={country.flags.svg}
                alt={country.flags.alt}
                className="flag"
              />
              <div className="country-content">
                <p className="card-title country-heading"> {country.name.official} </p>

                <div className="infoContainer">
                  <p>
                    <span className="card-description"> Native Names:</span>
                    {country.name.nativeName ? Object.keys(country.name.nativeName)
                      .map((key) => country.name.nativeName[key].common)
                      .join(", ") : 'N/A'}
                  </p>
                  <p>
                    <span className="card-description"> Population: </span>
                    {country.population.toLocaleString()}
                  </p>
                  <p>
                    <span className="card-description"> Region:</span>
                    {country.region}
                  </p>
                  <p>
                    <span className="card-description"> Sub Region:</span>
                    {country.subregion}
                  </p>
                  <p>
                    <span className="card-description"> Capital:</span>
                    {country.capital}
                  </p>

                  <p>
                    <span className="card-description">Top Level Domain:</span>
                    {country.tld?.[0]}
                  </p>
                  <p>
                    <span className="card-description"> Currencies: </span>
                    {country.currencies ? Object.keys(country.currencies)
                      .map((curElem) => country.currencies[curElem].name)
                      .join(", ") : 'N/A'}
                  </p>
                  <p>
                    <span className="card-description">Languages: </span>
                    {country.languages ? Object.keys(country.languages)
                      .map((key) => country.languages[key])
                      .join(", ") : 'N/A'}
                  </p>
                </div>
              </div>
            </div>
          )}
          <div className="country-card-backBtn">
            <NavLink to="/country" className="backBtn read-button">
              <button className="glow-btn btn btn-darken btn-inline bg-white-box explore-btn">Go Back</button>
            </NavLink>
          </div>
        </div>
      </section>
    </>
  );
};

export default CountryDetails;
