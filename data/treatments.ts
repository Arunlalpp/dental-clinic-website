/** TREATMENTS — service names are the clinic's own; blurbs are generic, non-promissory descriptions (review before launch). */


export interface Treatment {
  id: string;
  index: string;        // "01".."14" for the editorial numbering
  title: string;        // display title (may wrap across lines in UI)
  category: string;     // grouping tag
  blurb: string;        // neutral, non-promissory description
}

export const treatments: Treatment[] = [
  {
    id: "root-canal",
    index: "01",
    title: "Root Canal Treatment",
    category: "Endodontics",
    blurb:
      "Removal of infected pulp and sealing of the tooth to relieve pain and preserve the natural tooth.",
  },
  {
    id: "implants",
    index: "02",
    title: "Implant Dentistry",
    category: "Restorative",
    blurb:
      "Titanium implants that replace missing tooth roots and support fixed, natural-looking replacements.",
  },
  {
    id: "orthodontics",
    index: "03",
    title: "Orthodontic Treatment",
    category: "Orthodontics",
    blurb:
      "Braces and appliances that gradually correct alignment and bite for healthier, straighter teeth.",
  },
  {
    id: "cosmetic",
    index: "04",
    title: "Cosmetic Dentistry",
    category: "Aesthetic",
    blurb:
      "Treatments focused on the appearance of your teeth, gums and overall smile.",
  },
  {
    id: "veneers",
    index: "05",
    title: "Dental Veneers",
    category: "Aesthetic",
    blurb:
      "Thin custom shells bonded to the front of teeth to reshape, brighten and refine a smile.",
  },
  {
    id: "fpd",
    index: "06",
    title: "Fixed Partial Dentures",
    category: "Restorative",
    blurb:
      "Fixed bridges that replace one or more missing teeth using the neighbouring teeth for support.",
  },
  {
    id: "full-dentures",
    index: "07",
    title: "Full Dentures",
    category: "Restorative",
    blurb:
      "Complete removable sets that restore function and appearance when all teeth are missing.",
  },
  {
    id: "periodontics",
    index: "08",
    title: "Periodontic Treatments",
    category: "Gum Care",
    blurb:
      "Care for the gums and supporting structures, from deep cleaning to advanced gum therapy.",
  },
  {
    id: "extractions",
    index: "09",
    title: "Surgical Removal of Teeth",
    category: "Oral Surgery",
    blurb:
      "Surgical extraction of teeth that cannot be saved or that are impacted, done with careful aftercare.",
  },
  {
    id: "pediatric",
    index: "10",
    title: "Pediatric Dentistry",
    category: "Children",
    blurb:
      "Gentle, child-focused dental care to build healthy habits and comfortable early experiences.",
  },
  {
    id: "xray-rvg",
    index: "11",
    title: "Dental X-ray / RVG",
    category: "Diagnostics",
    blurb:
      "Digital radiography (RVG) for precise, low-exposure imaging that guides accurate diagnosis.",
  },
  {
    id: "smile-designing",
    index: "12",
    title: "Smile Designing",
    category: "Aesthetic",
    blurb:
      "A planned approach that combines cosmetic treatments to shape a balanced, natural-looking smile.",
  },
  {
    id: "removable-rpd",
    index: "13",
    title: "Removable RPD",
    category: "Restorative",
    blurb:
      "Removable partial dentures that fill gaps from missing teeth while remaining easy to clean.",
  },
  {
    id: "aligners",
    index: "14",
    title: "Dental Aligners",
    category: "Orthodontics",
    blurb:
      "Clear, removable aligners that straighten teeth discreetly as an alternative to fixed braces.",
  },
];
