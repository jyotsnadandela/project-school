export interface StubSource {
  id: string;
  title: string;
  url: string;
  rawText: string;
}

/**
 * Curated stub sources for Hyderabad-area schools.
 * Replace or extend this module with scrapers, external APIs, or CSV imports.
 */
export const HYDERABAD_SCHOOL_STUBS: StubSource[] = [
  {
    id: "stub-1",
    title: "Affordable schools with playgrounds – Hyderabad guide",
    url: "https://example.com/hyderabad-affordable-schools",
    rawText:
      "Delhi Public School Nacharam offers CBSE curriculum with annual fees around INR 80,000–1,20,000. Large playground and sports facilities rated highly by parents. Located in Nacharam, Hyderabad, Telangana.",
  },
  {
    id: "stub-2",
    title: "Top budget schools Hyderabad playgrounds",
    url: "https://example.com/budget-schools-hyderabad",
    rawText:
      "Johnson Grammar School Habsiguda is known for affordable fees of about INR 60,000–95,000 per year. Good outdoor playground and basketball court. Habsiguda, Hyderabad, Telangana, India.",
  },
  {
    id: "stub-3",
    title: "School fee and facilities directory Hyderabad",
    url: "https://example.com/school-directory-hyd",
    rawText:
      "St. Ann's High School Secunderabad charges roughly INR 45,000–70,000 annually. Spacious playground and games period for primary classes. Secunderabad, Hyderabad metro, Telangana.",
  },
  {
    id: "stub-4",
    title: "Playground-focused schools near Hyderabad",
    url: "https://example.com/playground-schools",
    rawText:
      "Oakridge International School Bachupally has strong sports infrastructure; annual fees approx INR 2,50,000–4,00,000. Large campus playground. Bachupally, Hyderabad, Telangana.",
  },
  {
    id: "stub-5",
    title: "Mid-range CBSE schools Hyderabad fees",
    url: "https://example.com/cbse-midrange-hyd",
    rawText:
      "Meridian School Madhapur annual fees about INR 1,00,000–1,60,000. Dedicated playground and indoor sports. Madhapur, Hyderabad, Telangana.",
  },
  {
    id: "stub-6",
    title: "Affordable schools Gachibowli area",
    url: "https://example.com/gachibowli-schools",
    rawText:
      "Chirec International Kondapur is premium; nearby Vidyanjali High School Gachibowli offers more affordable options around INR 55,000–85,000 with a decent playground. Gachibowli, Hyderabad, Telangana.",
  },
  {
    id: "stub-7",
    title: "School playground ratings Hyderabad parents",
    url: "https://example.com/playground-ratings",
    rawText:
      "Kendriya Vidyalaya Uppal: central government school, fees roughly INR 15,000–30,000/year. Large playground and athletics. Uppal, Hyderabad, Telangana.",
  },
  {
    id: "stub-8",
    title: "Kukatpally school fees and facilities",
    url: "https://example.com/kukatpally-schools",
    rawText:
      "Vikas The Concept School Kukatpally annual fees about INR 70,000–1,10,000. Good playground and cricket nets. Kukatpally, Hyderabad, Telangana.",
  },
];
