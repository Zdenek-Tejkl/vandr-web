import type { Guide } from "@/lib/guides";
import { monthNames } from "@/lib/seo-pages";

// Počasí po měsících: sloupec od nejnižší po nejvyšší teplotu, pod ním dny s deštěm.
// Obrázek je pro oči, čtečky dostanou tabulku.

export function Climate({ g }: { g: Guide }) {
  const top = Math.max(...g.climate_m.map((m) => m[0]));
  const bottom = Math.min(...g.climate_m.map((m) => m[1]));
  const span = top - bottom || 1;
  const pos = (t: number) => `${((t - bottom) / span) * 100}%`;
  const deg = (t: number) => `${String(t).replace("-", "\u2212")}°`;

  return (
    <figure className="climate">
      <div className="climate-chart" aria-hidden="true">
        {g.climate_m.map(([max, min, rain], i) => (
          <div key={monthNames[i]} className="climate-col">
            <div className="climate-plot">
              <div className="climate-bar" style={{ bottom: pos(min), height: `${((max - min) / span) * 100}%` }}>
                <span className="climate-max">{deg(max)}</span>
                <span className="climate-min">{deg(min)}</span>
              </div>
            </div>
            <span className="climate-month">{i + 1}</span>
            <span className="climate-rain">{rain}</span>
          </div>
        ))}
      </div>
      <figcaption>
        {g.climate_city}: teploty od nejnižší po nejvyšší ve °C, pod čísly měsíců počet dnů s deštěm.
      </figcaption>
      <div className="sr-only">
        <table>
          <caption>Počasí po měsících, {g.climate_city}</caption>
          <thead>
            <tr>
              <th scope="col">Měsíc</th>
              <th scope="col">Nejvyšší teplota °C</th>
              <th scope="col">Nejnižší teplota °C</th>
              <th scope="col">Dny s deštěm</th>
            </tr>
          </thead>
          <tbody>
            {g.climate_m.map(([max, min, rain], i) => (
              <tr key={monthNames[i]}>
                <th scope="row">{monthNames[i]}</th>
                <td>{max}</td>
                <td>{min}</td>
                <td>{rain}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
