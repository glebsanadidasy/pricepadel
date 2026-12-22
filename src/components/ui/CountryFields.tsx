"use client";

import { useEffect, useRef, useState } from "react";
import { COUNTRIES, customerPaysDuties, DUTIES_NOTE, needsPostcode } from "@/config/countries";
import { Field, inputClass, Notice } from "./Form";

/**
 * City, postcode and country of a delivery address (checkout and account). The postcode is optional in countries that
 * don't use one, and customers outside the UK and EU see that import duty is theirs to pay. All checked again on the server.
 * Give it `key={country}` when the form comes back with an error, so the chosen country survives the form reset.
 */
export function CountryFields({ countries, city, postcode, country }: { countries: string[]; city?: string; postcode?: string; country?: string }) {
  const options = COUNTRIES.filter(([code]) => countries.includes(code));
  const [chosen, setChosen] = useState<string>(options.find(([code]) => code === country)?.[0] ?? options[0]?.[0] ?? "GB");
  const select = useRef<HTMLSelectElement>(null);
  // React resets the form after every answer from the server: read back the country the select went to.
  useEffect(() => {
    const form = select.current?.form;
    const sync = () => setTimeout(() => select.current && setChosen(select.current.value));
    form?.addEventListener("reset", sync);
    return () => form?.removeEventListener("reset", sync);
  }, []);
  return (
    <>
      <Field label="City" name="city" autoComplete="address-level2" required defaultValue={city} hint="Add the state or region if your country uses one." />
      <Field label="Postcode" name="postcode" autoComplete="postal-code" required={needsPostcode(chosen)} defaultValue={postcode} hint={needsPostcode(chosen) ? undefined : "Leave empty if your address has none."} />
      <label className="block text-[14px] text-ink sm:col-span-2">
        <span className="font-bold">
          Country<span className="text-[#c0392b]"> *</span>
        </span>
        <select ref={select} name="country" defaultValue={chosen} onChange={(e) => setChosen(e.target.value)} autoComplete="country" className={`${inputClass} mt-[6px]`}>
          {options.map(([code, name]) => (
            <option key={code} value={code}>
              {name}
            </option>
          ))}
        </select>
      </label>
      {customerPaysDuties(chosen) && (
        <div className="sm:col-span-2" data-testid="duties-note">
          <Notice>{DUTIES_NOTE}</Notice>
        </div>
      )}
      <p className="text-[13px] text-[#888] sm:col-span-2">
        {chosen === "GB" ? "Including Northern Ireland and the Scottish islands. We can’t deliver to the Channel Islands, the Isle of Man, BFPO or PO boxes." : "We can’t deliver to PO boxes: please give a street address."}
      </p>
    </>
  );
}
