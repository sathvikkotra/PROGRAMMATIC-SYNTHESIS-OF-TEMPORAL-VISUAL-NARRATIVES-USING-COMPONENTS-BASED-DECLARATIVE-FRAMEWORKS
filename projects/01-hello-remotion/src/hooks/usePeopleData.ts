import people from "../data/people.json";

export type Person = {
  name: string;
  position: string;
  department: string;
  year: string;
  gmail: string;
  photo: string;
  background: string;
};

export const usePeopleData = (): Person[] => {
  return people.map((p: any) => ({
    name: p.name,
    position: p.position,
    department: p.department,
    year: p.year,
    gmail: p.gmail,
    photo: p.photo,
    background: p.background,
  }));
};