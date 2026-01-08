export enum Location {
  HEGAS = "Hegas",
  REHAB = "Rehab",
  TAGM3 = "Tagm3",
  MADENT_NASR = "Madent Nasr",
  TALABAT = "Talabat"
}

export enum Type {
  PIZZA = "Pizza",
  SORAIAN = "Soraian",
  FRIED_CHICKEN = "Fried Chicken",
  SHRIMP_KEBDA = "Shrimp & Kebda",
  MASHAWI = "Mashawi",
  SHAWERMA = "Shawerma",
  FETEER = "Feteer"
}

export interface Food {
  title: string;
  location: Location;
  type: Type;
}

