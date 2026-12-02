import { ComposableMap, Geographies, Geography, ZoomableGroup } from "react-simple-maps";
import { toMapCountryName } from "../utils/countryNames";
import type { CountryStatistic } from "../types/book";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

type Props = { countries: CountryStatistic[] };

export default function WorldMap({ countries }: Props) {
  const countrySet = new Set(countries.map((item) => toMapCountryName(item.country).toLowerCase()));

  return (
    <div className="map-wrap">
      <ComposableMap projectionConfig={{ scale: 145 }} width={800} height={430} className="world-map">
        <ZoomableGroup>
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const name = String(geo.properties.name ?? "");
                const active = countrySet.has(name.toLowerCase());
                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={active ? "#c7f36b" : "#343b35"}
                    stroke="#171b18"
                    strokeWidth={0.55}
                    style={{
                      default: { outline: "none" },
                      hover: { fill: active ? "#e0ff9a" : "#566158", outline: "none" },
                      pressed: { outline: "none" },
                    }}
                  />
                );
              })
            }
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>
      <p className="map-note">Highlighted countries are represented in your author collection.</p>
    </div>
  );
}
